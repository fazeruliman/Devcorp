import React, { ReactNode } from 'react';
import { Pressable, StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { radius, spacing } from '../constants/layout';
import { useSettings } from '../context/SettingsContext';

interface CardProps {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
  padded?: boolean;
}

export function Card({ children, style, onPress, padded = true }: CardProps) {
  const { theme } = useSettings();
  const content = (
    <View
      style={[
        styles.card,
        {
          backgroundColor: theme.surfaceCard,
          shadowColor: theme.cardShadow,
        },
        padded && styles.padded,
        style,
      ]}
    >
      {children}
    </View>
  );
  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        style={({ pressed }) => pressed && styles.pressed}
      >
        {content}
      </Pressable>
    );
  }
  return content;
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.xl,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 2,
  },
  padded: {
    padding: spacing.gutterCard,
  },
  pressed: {
    transform: [{ scale: 0.95 }],
  },
});