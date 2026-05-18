import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, TouchableOpacity, type StyleProp, type ViewStyle } from 'react-native';

import { COLORS, RADIUS, SHADOW } from '../constants/theme';

type IconName = keyof typeof Ionicons.glyphMap;

interface Props {
  onPress: () => void;
  icon: IconName;
  style?: StyleProp<ViewStyle>;
}

export default function FloatingActionButton({ onPress, icon, style }: Props): React.JSX.Element {
  return (
    <TouchableOpacity activeOpacity={0.85} onPress={onPress} style={[styles.button, style]}>
      <Ionicons name={icon} color={COLORS.white} size={24} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    ...SHADOW.primary,
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.full,
    height: 56,
    justifyContent: 'center',
    width: 56,
  },
});
