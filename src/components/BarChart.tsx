import React, { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { BarItem } from '../services/api';
import { useSettings } from '../context/SettingsContext';
import { AppText } from './AppText';
import { chartPalette } from '../constants/colors';

interface BarChartProps {
  data: BarItem[];
  height?: number;
  barRadius?: number;
  gap?: number;
  inactive?: string;
}

function readValue(item: BarItem): number {
  if (typeof item.value === 'number') return item.value;
  const alt = (item as BarItem & { y?: number })?.y ?? 0;
  return typeof alt === 'number' ? alt : 0;
}

function readLabel(item: BarItem): string {
  return String(item.label ?? item.title ?? item.name ?? '');
}

export function BarChart({
  data,
  height = 192,
  barRadius = 6,
  gap = 8,
  inactive,
}: BarChartProps) {
  const { theme } = useSettings();
  const max = useMemo(
    () => data.reduce((m, d) => Math.max(m, Math.abs(readValue(d)) || 0), 1),
    [data],
  );

  if (!data.length) {
    return (
      <View style={[styles.empty, { height }]}>
        <AppText variant="bodyMd" color={theme.textSecondary}>
          No bar chart data.
        </AppText>
      </View>
    );
  }

  const inactiveColor = inactive ?? theme.outlineVariant;
  const barCount = data.length;

  return (
    <View style={[styles.container, { height }]}>
      {data.map((item, idx) => {
        const v = readValue(item);
        const pct = max > 0 ? (Math.abs(v) / max) * 100 : 0;
        const color = item.color || chartPalette[idx % chartPalette.length];
        const dimmed = barCount === 7 && idx >= 5; // weekend dimming, weekly M-S
        return (
          <View key={idx} style={styles.column}>
            <View style={styles.barWrap}>
              <View
                style={{
                  flexGrow: 1,
                  justifyContent: 'flex-end',
                }}
              >
                <View
                  style={{
                    height: `${pct}%`,
                    backgroundColor: dimmed ? inactiveColor : color,
                    borderRadius: barRadius,
                    opacity: dimmed ? 0.4 : 1,
                  }}
                />
              </View>
            </View>
            <AppText
              variant="labelMd"
              color={theme.textSecondary}
              style={styles.label}
            >
                {readLabel(item)}
              </AppText>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  column: {
    flex: 1,
    marginHorizontal: 2,
    height: '100%',
    alignItems: 'center',
  },
  barWrap: {
    flex: 1,
    width: '100%',
  },
  label: {
    marginTop: 8,
  },
  empty: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});