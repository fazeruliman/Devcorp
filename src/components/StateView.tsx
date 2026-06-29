import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { spacing } from '../constants/layout';
import { useSettings } from '../context/SettingsContext';
import { Button } from './TextInput';
import { AppText } from './AppText';

export function LoadingState({ label = 'Loading…' }: { label?: string }) {
  const { theme } = useSettings();
  return (
    <View style={styles.wrap}>
      <ActivityIndicator size="large" color={theme.primary} />
      <AppText variant="bodyMd" color={theme.textSecondary} style={styles.label}>
        {label}
      </AppText>
    </View>
  );
}

export function ErrorState({
  message,
  onRetry,
}: {
  message: string;
  onRetry?: () => void;
}) {
  const { theme } = useSettings();
  return (
    <View style={styles.wrap}>
      <AppText variant="titleLg" color={theme.error} style={styles.label}>
        Something went wrong
      </AppText>
      <AppText variant="bodyMd" color={theme.textSecondary} style={styles.label}>
        {message}
      </AppText>
      {onRetry ? (
        <View style={{ marginTop: spacing.stackMd }}>
          <Button label="Try again" onPress={onRetry} />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.stackLg,
    paddingHorizontal: spacing.stackMd,
  },
  label: {
    marginTop: spacing.stackMd,
    textAlign: 'center',
  },
});