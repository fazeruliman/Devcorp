import React, { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { radius, spacing } from '../constants/layout';
import { useSettings } from '../context/SettingsContext';
import { AppText } from './AppText';

type IconName = React.ComponentProps<typeof MaterialIcons>['name'];

interface InputProps {
  value: string;
  onChangeText: (v: string) => void;
  placeholder: string;
  icon: IconName;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'email-address';
  autoCapitalize?: 'none' | 'sentences';
  error?: string | null;
}

export function Input({
  value,
  onChangeText,
  placeholder,
  icon,
  secureTextEntry,
  keyboardType = 'default',
  autoCapitalize = 'none',
  error,
}: InputProps) {
  const { theme } = useSettings();
  const [secure, setSecure] = useState(!!secureTextEntry);
  const [focused, setFocused] = useState(false);

  const borderColor = focused
    ? theme.primary
    : error
      ? theme.error
      : theme.outlineVariant;

  return (
    <View>
      <View
        style={[
          styles.container,
          { backgroundColor: theme.surfaceCard, borderColor },
        ]}
      >
        <MaterialIcons name={icon} size={20} color={theme.outline} />
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={theme.outline}
          secureTextEntry={secure}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={[styles.input, { color: theme.textPrimary }]}
        />
        {secureTextEntry && (
          <TouchableOpacity
            onPress={() => setSecure((s) => !s)}
            hitSlop={8}
            style={styles.trailing}
          >
            <MaterialIcons
              name={secure ? 'visibility-off' : 'visibility'}
              size={20}
              color={theme.outline}
            />
          </TouchableOpacity>
        )}
      </View>
      {error ? (
        <AppText variant="bodyMd" color={theme.error} style={styles.error}>
          {error}
        </AppText>
      ) : null}
    </View>
  );
}

interface ButtonProps {
  label: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'danger';
  icon?: IconName;
}


export function Button({
  label,
  onPress,
  loading,
  disabled,
  variant = 'primary',
  icon,
}: ButtonProps) {
  const { theme } = useSettings();
  const palette =
    variant === 'danger'
      ? { bg: theme.errorContainer, fg: theme.onErrorContainer }
      : variant === 'secondary'
        ? { bg: theme.primaryContainer, fg: theme.onPrimaryContainer }
        : { bg: theme.primary, fg: theme.onPrimary };
  const style: ViewStyle =
    variant === 'danger'
      ? { backgroundColor: 'transparent', borderWidth: 1, borderColor: theme.error }
      : { backgroundColor: palette.bg };

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.btn,
        style,
        (disabled || loading) && { opacity: 0.6 },
        pressed && styles.btnPressed,
      ]}
    >
      {loading ? (
        <Text style={[styles.btnText, { color: palette.fg, fontWeight: '600' }]}>
          Please wait…
        </Text>
      ) : (
        <View style={styles.btnContent}>
          <Text
            style={[
              styles.btnText,
              { color: variant === 'danger' ? theme.error : palette.fg },
            ]}
          >
            {label}
          </Text>
          {icon ? (
            <MaterialIcons
              name={icon}
              size={20}
              color={variant === 'danger' ? theme.error : palette.fg}
              style={{ marginLeft: spacing.stackSm }}
            />
          ) : null}
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 52,
    borderWidth: 1,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.gutterCard,
  },
  input: {
    flex: 1,
    marginLeft: 12,
    fontSize: 14,
  },
  trailing: {
    padding: 4,
    marginLeft: 8,
  },
  error: {
    marginTop: 4,
    marginLeft: 4,
  },
  btn: {
    height: 52,
    borderRadius: radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnText: {
    fontSize: 14,
    fontWeight: '700',
  },
  btnPressed: {
    transform: [{ scale: 0.98 }],
  },
});