import { StyleSheet, Text, View } from 'react-native';

import { COLORS, FONT_SIZE, RADIUS, SPACING } from '../constants/theme';
import type { OrderStatus } from '../types';

interface Props {
  status: OrderStatus;
}

const getStatusColors = (status: OrderStatus): { backgroundColor: string; color: string } => {
  switch (status) {
    case 'Pending':
      return { backgroundColor: COLORS.warningLight, color: COLORS.warning };
    case 'In Transit':
      return { backgroundColor: COLORS.primaryLight, color: COLORS.secondary };
    case 'Delivered':
      return { backgroundColor: COLORS.successLight, color: COLORS.success };
  }
};

export default function StatusBadge({ status }: Props): React.JSX.Element {
  const statusColors = getStatusColors(status);

  return (
    <View style={[styles.badge, { backgroundColor: statusColors.backgroundColor }]}>
      <Text style={[styles.text, { color: statusColors.color }]}>{status}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    borderRadius: RADIUS.full,
    paddingHorizontal: 10,
    paddingVertical: SPACING.xs,
  },
  text: {
    fontSize: FONT_SIZE.xs,
    fontWeight: '600',
  },
});
