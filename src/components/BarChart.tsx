import { StyleSheet, Text, View } from 'react-native';

import { COLORS, FONT_SIZE, RADIUS, SPACING } from '../constants/theme';
import type { WeeklyDataPoint } from '../types';

interface Props {
  data: WeeklyDataPoint[];
  maxHeight?: number;
}

export default function BarChart({ data, maxHeight = 160 }: Props): React.JSX.Element {
  const maxValue = Math.max(...data.map((item) => item.value), 1);

  return (
    <View style={[styles.chart, { height: maxHeight + 48 }]}>
      {data.map((item) => {
        const barHeight = (item.value / maxValue) * maxHeight;

        return (
          <View key={item.day} style={styles.item}>
            <Text style={styles.value}>{item.value}</Text>
            <View style={[styles.bar, { height: barHeight }]} />
            <Text style={styles.day}>{item.day}</Text>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  chart: {
    alignItems: 'flex-end',
    flexDirection: 'row',
    gap: SPACING.xs,
  },
  item: {
    alignItems: 'center',
    flex: 1,
  },
  value: {
    color: COLORS.primary,
    fontSize: FONT_SIZE.xs,
    marginBottom: SPACING.xs,
    textAlign: 'center',
  },
  bar: {
    alignSelf: 'stretch',
    backgroundColor: COLORS.primary,
    borderTopLeftRadius: RADIUS.sm,
    borderTopRightRadius: RADIUS.sm,
    marginHorizontal: 3,
  },
  day: {
    color: COLORS.textMuted,
    fontSize: FONT_SIZE.xs,
    marginTop: SPACING.xs,
    textAlign: 'center',
  },
});
