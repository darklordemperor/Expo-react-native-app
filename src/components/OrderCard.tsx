import { StyleSheet, Text, View } from 'react-native';

import { COLORS, FONT_SIZE, RADIUS, SHADOW, SPACING } from '../constants/theme';
import type { Order } from '../types';
import StatusBadge from './StatusBadge';

interface Props {
  order: Order;
}

const formatCurrency = (amount: number): string => `฿${amount.toLocaleString('th-TH')}`;
const formatTimestamp = (timestamp: string): string =>
  new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(timestamp));

export default function OrderCard({ order }: Props): React.JSX.Element {
  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <Text style={styles.id}>{order.id}</Text>
        <StatusBadge status={order.status} />
      </View>
      <Text style={styles.recipient}>{order.recipient}</Text>
      <Text style={styles.address} numberOfLines={1}>
        {order.address}
      </Text>
      <View style={styles.bottomRow}>
        <Text style={styles.meta}>{formatTimestamp(order.timestamp)}</Text>
        <Text style={styles.amount}>{formatCurrency(order.amount)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    ...SHADOW.card,
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.lg,
    marginBottom: SPACING.sm,
    padding: SPACING.md,
  },
  topRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  id: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
  },
  recipient: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    marginTop: SPACING.sm,
  },
  address: {
    color: COLORS.textMuted,
    fontSize: FONT_SIZE.sm,
    marginTop: SPACING.xs,
  },
  bottomRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: SPACING.md,
  },
  meta: {
    color: COLORS.textMuted,
    fontSize: FONT_SIZE.sm,
  },
  amount: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
  },
});
