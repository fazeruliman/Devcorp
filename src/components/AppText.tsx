import React from 'react';
import { Text, TextProps, TextStyle } from 'react-native';
import { typography } from '../constants/layout';
import { useSettings } from '../context/SettingsContext';

type Variant = keyof typeof typography;

interface AppTextProps extends TextProps {
  variant?: Variant;
  color?: string;
}

export function AppText({ variant = 'bodyMd', color, style, ...rest }: AppTextProps) {
  const { theme } = useSettings();
  const t = typography[variant];
  const base: TextStyle = {
    fontSize: t.size,
    fontWeight: t.weight,
    lineHeight: t.lineHeight,
    color: color ?? theme.textPrimary,
  };
  return <Text style={[base, style]} {...rest} />;
}