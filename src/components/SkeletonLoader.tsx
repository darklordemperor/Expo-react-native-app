import { useEffect, useRef } from 'react';
import { Animated, StyleSheet, type ViewStyle } from 'react-native';

import { COLORS, RADIUS } from '../constants/theme';

interface Props {
  height: number;
  width?: ViewStyle['width'];
  style?: ViewStyle;
}

export default function SkeletonLoader({ height, width = '100%', style }: Props): React.JSX.Element {
  const opacity = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 0.8,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.3,
          duration: 600,
          useNativeDriver: true,
        }),
      ]),
    );

    animation.start();
    return () => animation.stop();
  }, [opacity]);

  return <Animated.View style={[styles.loader, { height, width, opacity }, style]} />;
}

const styles = StyleSheet.create({
  loader: {
    backgroundColor: COLORS.skeleton,
    borderRadius: RADIUS.md,
  },
});
