import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { COLORS, FONT_SIZE, RADIUS, SPACING } from '../constants/theme';

type IconName = keyof typeof Ionicons.glyphMap;

interface Props {
  label: string;
  value: string | number;
  icon: IconName;
}

export default function StatCard({ label, value, icon }: Props): React.JSX.Element {
  return (
    <View style={styles.card}>
      <Ionicons name={icon} size={20} color={COLORS.primary} />
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    minWidth: '45%',
    padding: SPACING.md,
  },
  value: {
    color: COLORS.text,
    fontSize: FONT_SIZE.xl,
    fontWeight: '700',
    marginTop: SPACING.sm,
  },
  label: {
    color: COLORS.textMuted,
    fontSize: FONT_SIZE.xs,
    marginTop: SPACING.xs,
  },
});
