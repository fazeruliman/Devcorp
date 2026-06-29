import React, { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { Circle, G, Path, Svg } from 'react-native-svg';
import { DonutSlice } from '../services/api';
import { useSettings } from '../context/SettingsContext';
import { chartPalette } from '../constants/colors';
import { AppText } from './AppText';

interface DonutChartProps {
  data: DonutSlice[];
  size?: number;
  thicknessRatio?: number; // fraction of radius for ring thickness
  centerLabel?: string;
  centerSubLabel?: string;
}

function polar(cx: number, cy: number, r: number, angle: number) {
  const rad = ((angle - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function arcPath(
  cx: number,
  cy: number,
  rOuter: number,
  rInner: number,
  startAngle: number,
  endAngle: number,
) {
  const outerStart = polar(cx, cy, rOuter, endAngle);
  const outerEnd = polar(cx, cy, rOuter, startAngle);
  const innerStart = polar(cx, cy, rInner, startAngle);
  const innerEnd = polar(cx, cy, rInner, endAngle);
  const largeArc = endAngle - startAngle <= 180 ? 0 : 1;
  return [
    `M ${outerStart.x} ${outerStart.y}`,
    `A ${rOuter} ${rOuter} 0 ${largeArc} 0 ${outerEnd.x} ${outerEnd.y}`,
    `L ${innerStart.x} ${innerStart.y}`,
    `A ${rInner} ${rInner} 0 ${largeArc} 1 ${innerEnd.x} ${innerEnd.y}`,
    'Z',
  ].join(' ');
}

export function DonutChart({
  data,
  size = 140,
  thicknessRatio = 0.2,
  centerLabel,
  centerSubLabel,
}: DonutChartProps) {
  const { theme } = useSettings();

  const slices = useMemo(() => {
    const total = data.reduce((sum, d) => sum + Math.abs(readValue(d)), 0);
    if (total <= 0) return [];
    let cumulative = 0;
    return data.map((d, i) => {
      const value = Math.abs(readValue(d));
      const startAngle = (cumulative / total) * 360;
      cumulative += value;
      const endAngle = (cumulative / total) * 360;
      const color =
        (d as DonutSlice & { color?: string }).color ||
        chartPalette[i % chartPalette.length];
      return { startAngle, endAngle, color };
    });
  }, [data]);

  const rOuter = size / 2;
  const rInner = rOuter * (1 - thicknessRatio);
  const cx = rOuter;
  const cy = rOuter;

  const overall =
    centerLabel ??
    (data.length
      ? `${Math.round(
          (Math.abs(readValue(data[0])) /
            Math.max(data.reduce((s, d) => s + Math.abs(readValue(d)), 0), 1)) *
            100,
        )}%`
      : '0%');

  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      {slices.length ? (
        <View>
          <Svg width={size} height={size}>
            <G>
              {slices.map((s, i) => (
                <Path
                  key={i}
                  d={arcPath(cx, cy, rOuter - 1, rInner + 1, s.startAngle, s.endAngle)}
                  fill={s.color}
                />
              ))}
              <Circle cx={cx} cy={cy} r={rInner} fill={theme.surfaceCard} />
            </G>
          </Svg>
          <View style={styles.centerWrap}>
            <AppText variant="headlineMd" color={theme.textPrimary}>
              {overall}
            </AppText>
            {centerSubLabel ? (
              <AppText variant="labelMd" color={theme.textSecondary}>
                {centerSubLabel}
              </AppText>
            ) : null}
          </View>
        </View>
      ) : (
        <View style={[styles.empty, { width: size, height: size, borderRadius: size / 2 }]}>
          <AppText variant="bodyMd" color={theme.textSecondary}>
            No data
          </AppText>
        </View>
      )}
    </View>
  );
}

function readValue(item: DonutSlice): number {
  if (typeof item.value === 'number') return item.value;
  const alt = (item as DonutSlice & { y?: number })?.y ?? 0;
  return typeof alt === 'number' ? alt : 0;
}

const styles = StyleSheet.create({
  centerWrap: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  empty: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
  },
});