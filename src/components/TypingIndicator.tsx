import { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';

import { COLORS, RADIUS, SPACING } from '../constants/theme';

interface Props {
  isBotTyping: boolean;
}

const DOTS = [0, 1, 2];

export default function TypingIndicator({ isBotTyping }: Props): React.JSX.Element | null {
  const opacities = useRef(DOTS.map(() => new Animated.Value(0.3))).current;

  useEffect(() => {
    const animations = opacities.map((opacity, index) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(index * 200),
          Animated.timing(opacity, {
            toValue: 1,
            duration: 300,
            useNativeDriver: true,
          }),
          Animated.timing(opacity, {
            toValue: 0.3,
            duration: 300,
            useNativeDriver: true,
          }),
        ]),
      ),
    );

    if (isBotTyping) {
      animations.forEach((animation) => animation.start());
    }

    return () => animations.forEach((animation) => animation.stop());
  }, [isBotTyping, opacities]);

  if (!isBotTyping) {
    return null;
  }

  return (
    <View style={styles.bubble}>
      {opacities.map((opacity, index) => (
        <Animated.View key={DOTS[index]} style={[styles.dot, { opacity }]} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  bubble: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.botBubble,
    borderBottomLeftRadius: SPACING.xs,
    borderRadius: RADIUS.lg,
    flexDirection: 'row',
    gap: SPACING.xs,
    marginBottom: SPACING.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
  },
  dot: {
    backgroundColor: COLORS.textMuted,
    borderRadius: RADIUS.full,
    height: SPACING.sm,
    width: SPACING.sm,
  },
});
