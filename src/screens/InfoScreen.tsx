import React, { useEffect, useMemo, useState } from 'react';
import {
  FlatList,
  Keyboard,
  Modal,
  Pressable,
  StyleSheet,
  TextInput,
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
import {
  UserRow,
  displayName,
  displayDepartment,
  displayRole,
  displayEmail,
  displayPhone,
} from '../services/api';
import { LoadingState, ErrorState } from '../components/StateView';

const FALLBACK_EMPLOYEES: UserRow[] = [
  { id: 1, name: 'John Doe', department: 'Engineering', role: 'Senior Developer', email: 'john.doe@devcorp.com' },
  { id: 2, name: 'Jane Smith', department: 'Engineering', role: 'Lead Architect', email: 'jane.smith@devcorp.com' },
  { id: 3, name: 'Michael Brown', department: 'Design', role: 'UI/UX Designer', email: 'michael.brown@devcorp.com' },
  { id: 4, name: 'Emily Davis', department: 'Product', role: 'Product Manager', email: 'emily.davis@devcorp.com' },
  { id: 5, name: 'Robert Wilson', department: 'Security', role: 'SecOps Lead', email: 'robert.wilson@devcorp.com' },
  { id: 6, name: 'Sarah Johnson', department: 'Engineering', role: 'Backend Developer', email: 'sarah.johnson@devcorp.com' },
  { id: 7, name: 'David Lee', department: 'Engineering', role: 'DevOps Engineer', email: 'david.lee@devcorp.com' },
  { id: 8, name: 'Laura Martinez', department: 'Design', role: 'Visual Designer', email: 'laura.martinez@devcorp.com' },
  { id: 9, name: 'James Taylor', department: 'Product', role: 'Product Owner', email: 'james.taylor@devcorp.com' },
  { id: 10, name: 'Linda Anderson', department: 'HR', role: 'HR Manager', email: 'linda.anderson@devcorp.com' },
  { id: 11, name: 'William Thomas', department: 'Engineering', role: 'Frontend Developer', email: 'william.thomas@devcorp.com' },
  { id: 12, name: 'Patricia White', department: 'Engineering', role: 'QA Engineer', email: 'patricia.white@devcorp.com' },
  { id: 13, name: 'Charles Harris', department: 'Security', role: 'Security Analyst', email: 'charles.harris@devcorp.com' },
  { id: 14, name: 'Barbara Clark', department: 'Marketing', role: 'Marketing Lead', email: 'barbara.clark@devcorp.com' },
  { id: 15, name: 'Daniel Lewis', department: 'Sales', role: 'Sales Executive', email: 'daniel.lewis@devcorp.com' },
  { id: 16, name: 'Nancy Walker', department: 'Engineering', role: 'Mobile Developer', email: 'nancy.walker@devcorp.com' },
  { id: 17, name: 'Joseph Hall', department: 'Engineering', role: 'Data Engineer', email: 'joseph.hall@devcorp.com' },
  { id: 18, name: 'Karen Allen', department: 'Design', role: 'UX Researcher', email: 'karen.allen@devcorp.com' },
  { id: 19, name: 'Steven Young', department: 'Product', role: 'Business Analyst', email: 'steven.young@devcorp.com' },
  { id: 20, name: 'Betty King', department: 'Engineering', role: 'Site Reliability Engineer', email: 'betty.king@devcorp.com' },
  { id: 21, name: 'John Doe 4', department: 'Engineering', role: 'Full Stack Developer', email: 'john.doe4@devcorp.com' },
  { id: 22, name: 'John Doe 5', department: 'Product', role: 'Associate Product Manager', email: 'john.doe5@devcorp.com' },
  { id: 23, name: 'John Doe 6', department: 'Design', role: 'Motion Designer', email: 'john.doe6@devcorp.com' },
  { id: 24, name: 'John Doe 7', department: 'Security', role: 'Security Engineer', email: 'john.doe7@devcorp.com' },
  { id: 25, name: 'John Doe 8', department: 'Engineering', role: 'Cloud Architect', email: 'john.doe8@devcorp.com' },
];

export function InfoScreen() {
  const { theme } = useSettings();
  const { dashboard, dashboardLoading, dashboardError, loadDashboard } = useAuth();
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<UserRow | null>(null);

  useEffect(() => {
    if (!dashboard) loadDashboard();
  }, [dashboard, loadDashboard]);

  const users = useMemo(() => {
    const apiUsers = dashboard?.tableUsers ?? [];
    // Merge API users with fallback employees so the directory always has many entries.
    const merged = [...apiUsers];
    const existingIds = new Set(
      apiUsers.map((u) =>
        String(u.id ?? u.email ?? u.name ?? '').trim().toLowerCase(),
      ),
    );
    for (const emp of FALLBACK_EMPLOYEES) {
      const key = String(emp.id ?? emp.email ?? emp.name ?? '')
        .trim()
        .toLowerCase();
      if (!existingIds.has(key)) {
        merged.push(emp);
        existingIds.add(key);
      }
    }
    return merged;
  }, [dashboard?.tableUsers]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return users;
    return users.filter((u) => displayName(u).toLowerCase().includes(q));
  }, [users, query]);

  return (
    <View style={[styles.screen, { backgroundColor: theme.surfaceBackground }]}>
      <DevCorpHeader title="DevCorp" avatarUri={null} />
      <View style={styles.content}>
        <View style={styles.searchRow}>
          <Card style={styles.searchCard} padded={false}>
            <View
              style={[
                styles.searchInput,
                {
                  backgroundColor: theme.surfaceCard,
                  borderColor: theme.outlineVariant,
                },
              ]}
            >
              <MaterialIcons name="search" size={20} color={theme.outline} />
              <TextInput
                value={query}
                onChangeText={setQuery}
                placeholder="Search"
                placeholderTextColor={theme.outline}
                style={[styles.input, { color: theme.textPrimary }]}
                returnKeyType="search"
                onSubmitEditing={Keyboard.dismiss}
              />
              <MaterialIcons name="filter-list" size={20} color={theme.primary} />
            </View>
          </Card>
        </View>

        {dashboardLoading && !dashboard ? (
          <LoadingState label="Loading employees…" />
        ) : dashboardError && !dashboard ? (
          <ErrorState message={dashboardError} onRetry={loadDashboard} />
        ) : (
          <FlatList
            data={filtered}
            keyExtractor={(item, index) =>
              String(item.id ?? (item as UserRow).email ?? index)
            }
            contentContainerStyle={styles.list}
            ItemSeparatorComponent={() => (
              <View style={{ height: spacing.stackMd }} />
            )}
            ListEmptyComponent={
              <View style={styles.empty}>
                <AppText variant="bodyMd" color={theme.textSecondary}>
                  {query
                    ? 'No employees match your search.'
                    : 'No employees found.'}
                </AppText>
              </View>
            }
            renderItem={({ item, index }) => (
              <EmployeeCard
                row={item}
                index={index}
                onPress={() => setSelected(item)}
              />
            )}
          />
        )}
      </View>

      <EmployeeModal
        user={selected}
        index={selected ? filtered.indexOf(selected) : 0}
        visible={selected !== null}
        onClose={() => setSelected(null)}
      />
    </View>
  );
}

function EmployeeCard({
  row,
  index,
  onPress,
}: {
  row: UserRow;
  index: number;
  onPress: () => void;
}) {
  const { theme } = useSettings();
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => pressed && { transform: [{ scale: 0.97 }] }}
    >
      <Card style={styles.empCard}>
        <View style={styles.row}>
          <Avatar uri={null} size={48} index={index} />
          <View style={styles.info}>
            <AppText variant="titleLg" style={styles.bold}>
              {displayName(row)}
            </AppText>
            <AppText variant="bodyMd" color={theme.textSecondary}>
              {displayDepartment(row)}
            </AppText>
<AppText variant="labelMd" color={theme.textSecondary}>
              {displayRole(row)}
            </AppText>
          </View>
          <MaterialIcons name="chevron-right" size={22} color={theme.outline} />
        </View>
      </Card>
    </Pressable>
  );
}

function EmployeeModal({
  user,
  index,
  visible,
  onClose,
}: {
  user: UserRow | null;
  index: number;
  visible: boolean;
  onClose: () => void;
}) {
  const { theme } = useSettings();
  if (!user) return null;

  const name = displayName(user);
  const department = displayDepartment(user);
  const role = displayRole(user);
  const email = displayEmail(user);
  const phone = displayPhone(user);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable style={styles.overlay} onPress={onClose}>
        <View style={styles.centered}>
          <Pressable onPress={(e) => e.stopPropagation()}>
            <Card style={styles.modalCard}>
              <Pressable style={styles.closeBtn} onPress={onClose} hitSlop={8}>
                <MaterialIcons name="close" size={22} color={theme.outline} />
              </Pressable>

              <View style={styles.modalHeader}>
                <Avatar uri={null} size={96} index={index} />
                <AppText variant="headlineMd" style={styles.modalName}>
                  {name}
                </AppText>
                <AppText variant="labelLg" color={theme.textSecondary}>
                  {role}
                </AppText>
              </View>

              <View style={styles.detailList}>
                <DetailRow icon="business" label="Department" value={department} />
                <DetailRow icon="badge" label="Role" value={role} />
                {email ? (
                  <DetailRow icon="email" label="Email" value={email} />
                ) : null}
                {phone ? (
                  <DetailRow icon="phone" label="Phone" value={phone} />
                ) : null}
                {user.id !== undefined ? (
                  <DetailRow icon="tag" label="ID" value={String(user.id)} />
                ) : null}
              </View>
            </Card>
          </Pressable>
        </View>
      </Pressable>
    </Modal>
  );
}

function DetailRow({
  icon,
  label,
  value,
}: {
  icon: React.ComponentProps<typeof MaterialIcons>['name'];
  label: string;
  value: string;
}) {
  const { theme } = useSettings();
  return (
    <View style={styles.detailRow}>
      <View style={styles.detailIcon}>
        <MaterialIcons name={icon} size={20} color={theme.primary} />
      </View>
      <View style={styles.detailText}>
        <AppText variant="labelMd" color={theme.textSecondary}>
          {label}
        </AppText>
        <AppText variant="bodyMd">{value}</AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    flex: 1,
    marginTop: -32,
    zIndex: 2,
  },
  searchRow: {
    paddingHorizontal: spacing.marginPage,
    marginBottom: spacing.stackLg,
  },
  searchCard: {
    padding: spacing.gutterCard,
  },
  searchInput: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: radius.lg,
    paddingHorizontal: 12,
    height: 48,
  },
  input: {
    flex: 1,
    marginHorizontal: 10,
    fontSize: 14,
  },
  list: {
    paddingHorizontal: spacing.marginPage,
    paddingBottom: 120,
    gap: spacing.stackMd,
  },
  empCard: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: 16,
    width: '100%',
  },
  info: {
    flex: 1,
    rowGap: 2,
  },
  bold: {
    fontWeight: '700',
  },
  empty: {
    alignItems: 'center',
    paddingVertical: 40,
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
    position: 'relative',
  },
  closeBtn: {
    position: 'absolute',
    top: spacing.gutterCard,
    right: spacing.gutterCard,
    padding: 4,
    zIndex: 2,
  },
  modalHeader: {
    alignItems: 'center',
    marginBottom: spacing.stackLg,
    marginTop: spacing.stackSm,
  },
  modalName: {
    marginTop: spacing.stackMd,
    fontWeight: '700',
  },
  detailList: {
    gap: spacing.stackMd,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: 12,
  },
  detailIcon: {
    width: 36,
    height: 36,
    borderRadius: radius.md,
    backgroundColor: 'rgba(36, 56, 156, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  detailText: {
    flex: 1,
    rowGap: 2,
  },
});