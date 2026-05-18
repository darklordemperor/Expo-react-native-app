import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import BarChart from '../components/BarChart';
import StatCard from '../components/StatCard';
import { COLORS, FONT_SIZE, RADIUS, SPACING } from '../constants/theme';
import { useStore } from '../store/useStore';

type DateRange = '7D' | '30D' | '90D';

const RANGES: DateRange[] = ['7D', '30D', '90D'];

export default function AnalyticsScreen(): React.JSX.Element {
  const analytics = useStore((state) => state.analytics);
  const insets = useSafeAreaInsets();
  const [activeRange, setActiveRange] = useState<DateRange>('7D');
  const statusTotal = analytics.statusData.reduce((sum, item) => sum + item.value, 0);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + SPACING.md, paddingBottom: insets.bottom + 120 }]}
    >
      <View style={styles.rangeRow}>
        {RANGES.map((range) => {
          const isActive = range === activeRange;
          return (
            <TouchableOpacity
              key={range}
              onPress={() => setActiveRange(range)}
              style={[styles.rangeButton, isActive ? styles.rangeButtonActive : styles.rangeButtonInactive]}
            >
              <Text style={[styles.rangeText, isActive ? styles.rangeTextActive : styles.rangeTextInactive]}>
                {range}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
      <View style={styles.statsGrid}>
        <StatCard label="Total Deliveries" value={analytics.total} icon="cube-outline" />
        <StatCard label="Success Rate" value={`${analytics.successRate}%`} icon="checkmark-circle-outline" />
        <StatCard label="Avg Time" value={`${analytics.avgTime}m`} icon="time-outline" />
        <StatCard label="Revenue" value={`฿${analytics.revenue.toLocaleString('th-TH')}`} icon="cash-outline" />
      </View>
      <Text style={styles.sectionTitle}>Weekly Deliveries</Text>
      <BarChart data={analytics.weeklyData} />
      <Text style={styles.sectionTitle}>Order Status</Text>
      <View style={styles.statusList}>
        {analytics.statusData.map((item) => {
          const percentage = statusTotal === 0 ? 0 : Math.round((item.value / statusTotal) * 100);
          return (
            <View key={item.label} style={styles.statusRow}>
              <View style={[styles.statusDot, { backgroundColor: item.color }]} />
              <Text style={styles.statusLabel}>{item.label}</Text>
              <View style={styles.statusBarOuter}>
                <View style={[styles.statusBarInner, { backgroundColor: item.color, flex: percentage }]} />
                <View style={{ flex: 100 - percentage }} />
              </View>
              <Text style={styles.statusPercent}>{percentage}%</Text>
            </View>
          );
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.background,
    flex: 1,
  },
  content: {
    padding: SPACING.md,
  },
  rangeRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  rangeButton: {
    borderRadius: RADIUS.full,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
  },
  rangeButtonActive: {
    backgroundColor: COLORS.primary,
  },
  rangeButtonInactive: {
    backgroundColor: COLORS.surface,
  },
  rangeText: {
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
  },
  rangeTextActive: {
    color: COLORS.white,
  },
  rangeTextInactive: {
    color: COLORS.textMuted,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  sectionTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.lg,
    fontWeight: '700',
    marginBottom: SPACING.md,
    marginTop: SPACING.lg,
  },
  statusList: {
    gap: SPACING.md,
  },
  statusRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  statusDot: {
    borderRadius: RADIUS.full,
    height: 10,
    width: 10,
  },
  statusLabel: {
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
    width: 72,
  },
  statusBarOuter: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.full,
    flex: 1,
    flexDirection: 'row',
    height: SPACING.sm,
    overflow: 'hidden',
  },
  statusBarInner: {
    borderRadius: RADIUS.full,
  },
  statusPercent: {
    color: COLORS.textMuted,
    fontSize: FONT_SIZE.sm,
    textAlign: 'right',
    width: 40,
  },
});
