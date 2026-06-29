import React, { useEffect } from 'react';
import {
  RefreshControl,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { spacing } from '../constants/layout';
import { useSettings } from '../context/SettingsContext';
import { useAuth } from '../context/AuthContext';
import { AppText } from '../components/AppText';
import { Card } from '../components/Card';
import { DevCorpHeader } from '../components/DevCorpHeader';
import { BarChart } from '../components/BarChart';
import { DonutChart } from '../components/DonutChart';
import { LoadingState, ErrorState } from '../components/StateView';
import { DonutSlice, BarItem, displayName } from '../services/api';
import { chartPalette } from '../constants/colors';
import { Pressable } from 'react-native';

const TASK_ALLOCATION_LABELS = ['Development', 'Research', 'Bugs', 'Meetings'];

const FALLBACK_BAR_DATA: BarItem[] = [
  { label: 'M', value: 60, color: chartPalette[0] },
  { label: 'T', value: 85, color: chartPalette[1] },
  { label: 'W', value: 45, color: chartPalette[2] },
  { label: 'T', value: 70, color: chartPalette[3] },
  { label: 'F', value: 90, color: chartPalette[0] },
  { label: 'S', value: 30, color: chartPalette[1] },
  { label: 'S', value: 25, color: chartPalette[2] },
];

const FALLBACK_DONUT_DATA: DonutSlice[] = [
  { label: 'Development', value: 45, color: chartPalette[0] },
  { label: 'Research', value: 22, color: chartPalette[1] },
  { label: 'Bugs', value: 18, color: chartPalette[2] },
  { label: 'Meetings', value: 15, color: chartPalette[3] },
];

function getDonutLabel(item: DonutSlice, index: number): string {
  const raw = item.label ?? item.title ?? item.name;
  if (typeof raw === 'string' && raw.trim().length > 0 && !/^Donut\s*\d+/i.test(raw)) {
    return raw;
  }
  return TASK_ALLOCATION_LABELS[index % TASK_ALLOCATION_LABELS.length];
}

export function HomeScreen() {
  const { theme } = useSettings();
  const {
    dashboard,
    dashboardLoading,
    dashboardError,
    loadDashboard,
  } = useAuth();

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const donutData: DonutSlice[] = dashboard?.chartDonut?.length
    ? dashboard.chartDonut.map((d, i) => ({
        ...d,
        color: (d as DonutSlice & { color?: string }).color || chartPalette[i % chartPalette.length],
        value: typeof d.value === 'number' ? d.value : (d as DonutSlice & { y?: number })?.y ?? 0,
      }))
    : FALLBACK_DONUT_DATA;

  const barData: BarItem[] = dashboard?.chartbar?.length
    ? dashboard.chartbar
    : FALLBACK_BAR_DATA;

  return (
    <View style={[styles.screen, { backgroundColor: theme.surfaceBackground }]}>
      <DevCorpHeader title="Hello, Alex" avatarUri={null} />
      <View style={styles.content}>
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={styles.scroll}
          refreshControl={
            <RefreshControl
              refreshing={dashboardLoading}
              onRefresh={loadDashboard}
              colors={[theme.primary]}
              tintColor={theme.primary}
            />
          }
        >
          <Card style={styles.card}>
            <View style={styles.cardHead}>
              <View>
                <AppText variant="titleLg">Weekly Performance</AppText>
                <AppText variant="bodyMd" color={theme.textSecondary}>
                  Project completion rates
                </AppText>
              </View>
              <MaterialIcons name="more-vert" size={22} color={theme.outline} />
            </View>
            <View style={{ marginTop: 16 }}>
              {dashboardLoading && !dashboard ? (
                <LoadingState label="Loading chart…" />
              ) : dashboardError && !dashboard ? (
                <ErrorState message={dashboardError} onRetry={loadDashboard} />
              ) : (
                <BarChart data={barData} />
              )}
            </View>
          </Card>

          <Card style={styles.card}>
            <View style={styles.donutRow}>
              <View style={styles.donutWrap}>
                <DonutChart data={donutData} size={140} centerSubLabel="Overall" />
              </View>
              <View style={styles.legend}>
                <AppText variant="titleLg" style={styles.legendTitle}>
                  Task Allocation
                </AppText>
                {donutData.length ? (
                  donutData.map((d, i) => {
                    const total = donutData.reduce(
                      (s, x) => s + Math.abs(typeof x.value === 'number' ? x.value : 0),
                      0,
                    );
                    const pct = total ? Math.round((Math.abs(typeof d.value === 'number' ? d.value : 0) / total) * 100) : 0;
                    return (
                      <View key={i} style={styles.legendRow}>
                        <View style={styles.legendLeft}>
                          <View
                            style={[
                              styles.dot,
                              {
                                backgroundColor:
                                  (d as DonutSlice & { color?: string }).color ||
                                  chartPalette[i % chartPalette.length],
                              },
                            ]}
                          />
                          <AppText variant="bodyMd">
                            {getDonutLabel(d, i)}
                          </AppText>
                        </View>
                        <AppText variant="labelLg" style={styles.bold}>
                          {pct}%
                        </AppText>
                      </View>
                    );
                  })
                ) : (
                  <AppText variant="bodyMd" color={theme.textSecondary}>
                    No allocation data.
                  </AppText>
                )}
              </View>
            </View>
          </Card>

          {dashboard?.tableUsers?.length ? (
            <Card style={styles.card}>
              <View style={styles.cardHead}>
                <AppText variant="titleLg">Recent Members</AppText>
              </View>
              <View style={{ marginTop: 8 }}>
                {dashboard.tableUsers.slice(0, 3).map((u, i) => (
                  <View key={i} style={styles.miniRow}>
                    <AppText variant="bodyMd" style={styles.bold} color={theme.textPrimary}>
                      {displayName(u)}
                    </AppText>
                    <AppText variant="labelMd" color={theme.textSecondary}>
                      {u.department ?? '—'}
                    </AppText>
                  </View>
                ))}
              </View>
            </Card>
          ) : null}

          <View style={styles.actions}>
            <QuickAction icon="add-task" label="New Project" tint={theme.primary} />
            <QuickAction icon="group" label="Team Chat" tint={theme.secondary} />
          </View>
        </ScrollView>
      </View>
    </View>
  );
}

function QuickAction({
  icon,
  label,
  tint,
}: {
  icon: React.ComponentProps<typeof MaterialIcons>['name'];
  label: string;
  tint: string;
}) {
  const { theme } = useSettings();
  return (
    <Pressable style={({ pressed }) => [styles.qa, pressed && { transform: [{ scale: 0.96 }] }]}>
      <Card style={styles.qaCard}>
        <View style={[styles.qaIcon, { backgroundColor: `${tint}1A` }]}>
          <MaterialIcons name={icon} size={22} color={tint} />
        </View>
        <AppText variant="labelLg" style={{ marginTop: 8 }}>
          {label}
        </AppText>
      </Card>
    </Pressable>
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
  scroll: {
    paddingHorizontal: spacing.marginPage,
    paddingBottom: spacing.stackLg + 80,
  },
  card: {
    marginBottom: spacing.stackLg,
  },
  cardHead: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  donutRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 24,
    flexWrap: 'wrap',
  },
  donutWrap: {
    alignItems: 'center',
  },
  legend: {
    flex: 1,
    minWidth: 140,
    gap: 6,
  },
  legendTitle: {
    marginBottom: 8,
  },
  legendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 2,
  },
  legendLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: 8,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  bold: {
    fontWeight: '700',
  },
  miniRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'rgba(0,0,0,0.08)',
  },
  actions: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 16,
  },
  qa: {
    flex: 1,
  },
  qaCard: {
    alignItems: 'flex-start',
  },
  qaIcon: {
    padding: 8,
    borderRadius: 10,
  },
});