import React, { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { spacing } from '../constants/layout';
import { useSettings } from '../context/SettingsContext';
import { AppText } from './AppText';
import { Avatar } from './Avatar';

interface HeaderProps {
  title: string;
  avatarUri?: string | null;
  onMenu?: () => void;
  children?: ReactNode;
}

export function DevCorpHeader({ title, avatarUri, onMenu }: HeaderProps) {
  const { theme } = useSettings();
  return (
    <View style={[styles.header, { backgroundColor: theme.primary }]}>
      <View style={styles.bar}>
        <View style={styles.left}>
          <Pressable onPress={onMenu} hitSlop={8} style={styles.menuBtn}>
            <MaterialIcons name="menu" size={26} color={theme.onPrimary} />
          </Pressable>
          <AppText variant="headlineLgMobile" color={theme.onPrimary}>
            {title}
          </AppText>
        </View>
        <View
          style={[
            styles.avatarBorder,
            { borderColor: `${theme.onPrimary}33` }, // 20% onPrimary
          ]}
        >
          <Avatar uri={avatarUri} size={40} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    height: 160,
    paddingTop: 56,
    paddingHorizontal: spacing.marginPage,
    justifyContent: 'flex-start',
    zIndex: 1,
  },
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  menuBtn: {
    padding: 4,
  },
  avatarBorder: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    overflow: 'hidden',
  },
});