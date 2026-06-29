import React from 'react';
import {
  Image,
  ImageURISource,
  StyleSheet,
  View,
} from 'react-native';
import { radius } from '../constants/layout';
import { useSettings } from '../context/SettingsContext';

const FALLBACK_AVATARS = [
  'https://i.pravatar.cc/120?img=12',
  'https://i.pravatar.cc/120?img=32',
  'https://i.pravatar.cc/120?img=5',
  'https://i.pravatar.cc/120?img=47',
  'https://i.pravatar.cc/120?img=68',
];

export function Avatar({
  uri,
  size = 48,
  index = 0,
}: {
  uri?: string | null;
  size?: number;
  index?: number;
}) {
  const { theme } = useSettings();
  const source: ImageURISource = uri
    ? { uri }
    : { uri: FALLBACK_AVATARS[index % FALLBACK_AVATARS.length] };
  return (
    <View
      style={[
        styles.wrap,
        { width: size, height: size, backgroundColor: theme.surfaceContainer },
      ]}
    >
      <Image
        source={source}
        style={{ width: size, height: size, borderRadius: radius.full }}
        resizeMode="cover"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    borderRadius: radius.full,
    overflow: 'hidden',
  },
});