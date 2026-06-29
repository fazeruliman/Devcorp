import React, { useState } from 'react';
import {
  Alert,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { spacing, radius } from '../constants/layout';
import { useSettings } from '../context/SettingsContext';
import { useAuth } from '../context/AuthContext';
import { AppText } from '../components/AppText';
import { Card } from '../components/Card';
import { Avatar } from '../components/Avatar';
import { DevCorpHeader } from '../components/DevCorpHeader';
import { Toggle } from '../components/Toggle';
import { Input, Button } from '../components/TextInput';

const INITIAL_PROFILE = {
  name: 'Alex Johnson',
  role: 'Senior Developer',
  avatar: null as string | null,
};
const APP_VERSION = 'v1.0.4';

interface Row {
  icon: React.ComponentProps<typeof MaterialIcons>['name'];
  label: string;
  kind: 'link' | 'toggle' | 'value';
}

export function SettingsScreen() {
  const { theme, isDark, toggleDark, notifications, toggleNotifications } =
    useSettings();
  const { signOut } = useAuth();
  const [loggingOut, setLoggingOut] = useState(false);
  const [profile, setProfile] = useState(INITIAL_PROFILE);
  const [editing, setEditing] = useState(false);
  const [draftName, setDraftName] = useState(profile.name);
  const [draftRole, setDraftRole] = useState(profile.role);

  const openEdit = () => {
    setDraftName(profile.name);
    setDraftRole(profile.role);
    setEditing(true);
  };

  const saveProfile = () => {
    setProfile((p) => ({ ...p, name: draftName.trim() || p.name, role: draftRole.trim() || p.role }));
    setEditing(false);
  };

  const handleLogout = () => {
    if (Platform.OS === 'web') {
      // Alert.alert is unreliable on web; sign out immediately.
      setLoggingOut(true);
      signOut().finally(() => setLoggingOut(false));
      return;
    }
    Alert.alert('Log out', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Log out',
        style: 'destructive',
        onPress: () => {
          setLoggingOut(true);
          signOut().finally(() => setLoggingOut(false));
        },
      },
    ]);
  };

  return (
    <View style={[styles.screen, { backgroundColor: theme.surfaceBackground }]}>
      <DevCorpHeader title="DevCorp" avatarUri={null} />

      {/* Profile card sits outside ScrollView so the avatar can overlap
          the header without being clipped by the ScrollView bounds. */}
      <View style={styles.content}>
        <Card
          style={[
            styles.profileCard,
            { backgroundColor: theme.surfaceCard },
          ]}
        >
          <View
            style={[
              styles.avatarWrap,
              {
                borderColor: theme.surfaceCard,
                backgroundColor: theme.surfaceContainer,
              },
            ]}
          >
            <Avatar uri={profile.avatar} size={96} />
          </View>
          <AppText variant="headlineMd" style={styles.center}>
            {profile.name}
          </AppText>
          <AppText
            variant="labelMd"
            color={theme.textSecondary}
            style={styles.center}
          >
            {profile.role}
          </AppText>
        </Card>

        <ScrollView
          style={styles.listScroll}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        >
          <Card style={styles.listCard} padded={false}>
            <ItemRow
              icon="edit"
              label="Edit Profile"
              kind="link"
              tint={theme.primary}
              onPress={openEdit}
            />
            <Divider />
            <View style={styles.row}>
              <View style={styles.rowLeft}>
                <MaterialIcons
                  name="notifications"
                  size={22}
                  color={theme.primary}
                />
                <AppText variant="titleLg">Notifications</AppText>
              </View>
              <Toggle
                value={notifications}
                onValueChange={toggleNotifications}
              />
            </View>
            <Divider />
            <View style={styles.row}>
              <View style={styles.rowLeft}>
                <MaterialIcons
                  name="dark-mode"
                  size={22}
                  color={theme.primary}
                />
                <AppText variant="titleLg">Dark Mode</AppText>
              </View>
              <Toggle value={isDark} onValueChange={toggleDark} />
            </View>
            <Divider />
            <View style={styles.row}>
              <View style={styles.rowLeft}>
                <MaterialIcons name="info" size={22} color={theme.primary} />
                <AppText variant="titleLg">App Version</AppText>
              </View>
              <AppText variant="labelLg" color={theme.textSecondary}>
                {APP_VERSION}
              </AppText>
            </View>
          </Card>

          <View style={styles.logoutWrap}>
            <Button
              label={loggingOut ? 'Logging out…' : 'Log Out'}
              onPress={handleLogout}
              variant="danger"
              loading={loggingOut}
              disabled={loggingOut}
            />
          </View>
        </ScrollView>

        <EditProfileModal
          visible={editing}
          name={draftName}
          role={draftRole}
          onChangeName={setDraftName}
          onChangeRole={setDraftRole}
          onSave={saveProfile}
          onClose={() => setEditing(false)}
        />
      </View>
    </View>
  );
}

function ItemRow({
  icon,
  label,
  tint,
  onPress,
}: {
  icon: React.ComponentProps<typeof MaterialIcons>['name'];
  label: string;
  kind: 'link' | 'toggle' | 'value';
  tint: string;
  onPress?: () => void;
}) {
  const { theme } = useSettings();
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && { opacity: 0.7 }]}
    >
      <View style={styles.rowLeft}>
        <MaterialIcons name={icon} size={22} color={tint} />
        <AppText variant="titleLg">{label}</AppText>
      </View>
      <MaterialIcons name="chevron-right" size={22} color={theme.outline} />
    </Pressable>
  );
}

function EditProfileModal({
  visible,
  name,
  role,
  onChangeName,
  onChangeRole,
  onSave,
  onClose,
}: {
  visible: boolean;
  name: string;
  role: string;
  onChangeName: (v: string) => void;
  onChangeRole: (v: string) => void;
  onSave: () => void;
  onClose: () => void;
}) {
  const { theme } = useSettings();
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.overlay} onPress={onClose}>
        <View style={styles.centered}>
          <Pressable onPress={(e) => e.stopPropagation()}>
            <Card style={styles.modalCard}>
              <AppText variant="titleLg" style={styles.modalTitle}>
                Edit Profile
              </AppText>
              <Input
                value={name}
                onChangeText={onChangeName}
                placeholder="Name"
                icon="person"
              />
              <View style={{ height: 12 }} />
              <Input
                value={role}
                onChangeText={onChangeRole}
                placeholder="Role"
                icon="work"
              />
              <View style={styles.modalActions}>
                <View style={{ flex: 1 }}>
                  <Button label="Cancel" onPress={onClose} variant="secondary" />
                </View>
                <View style={{ flex: 1 }}>
                  <Button label="Save" onPress={onSave} />
                </View>
              </View>
            </Card>
          </Pressable>
        </View>
      </Pressable>
    </Modal>
  );
}

function Divider() {
  const { theme } = useSettings();
  return (
    <View
      style={{
        height: StyleSheet.hairlineWidth,
        backgroundColor: `${theme.outlineVariant}66`,
        marginLeft: 56,
      }}
    />
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    flex: 1,
    marginTop: 0,
    zIndex: 2,
    paddingHorizontal: spacing.marginPage,
  },
  profileCard: {
    alignItems: 'center',
    padding: spacing.gutterCard,
    paddingTop: 0,
  },
  avatarWrap: {
    marginTop: -48,
    marginBottom: spacing.stackMd,
    borderRadius: radius.full,
    overflow: 'hidden',
    borderWidth: 4,
    backgroundColor: '#e9e8e8',
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  center: {
    textAlign: 'center',
  },
  listScroll: {
    flex: 1,
    marginTop: spacing.stackLg,
  },
  listContent: {
    paddingBottom: 120,
  },
  listCard: {
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.gutterCard,
    paddingVertical: spacing.gutterCard,
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: 16,
  },
  logoutWrap: {
    marginTop: spacing.stackLg + 8,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.marginPage,
  },
  centered: {
    width: '100%',
    maxWidth: 360,
  },
  modalCard: {
    padding: spacing.gutterCard,
  },
  modalTitle: {
    marginBottom: spacing.stackMd,
  },
  modalActions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: spacing.stackLg,
  },
});