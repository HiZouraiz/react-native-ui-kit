import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from '../theme/ThemeContext';

type SkeletonVariant = 'text' | 'card' | 'avatar' | 'list';

interface SkeletonProps {
  variant?: SkeletonVariant;
  width?: number | string;
  height?: number;
  borderRadius?: number;
  count?: number;
  style?: ViewStyle;
}

const SkeletonPulse: React.FC<{ style?: ViewStyle; bgColor: string }> = ({ style, bgColor }) => {
  const opacity = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, { toValue: 1, duration: 800, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0.3, duration: 800, useNativeDriver: true }),
      ])
    );
    animation.start();
    return () => animation.stop();
  }, [opacity]);

  return <Animated.View style={[{ backgroundColor: bgColor, opacity }, style]} />;
};

const Skeleton: React.FC<SkeletonProps> = ({
  variant = 'text',
  width,
  height,
  borderRadius,
  count = 1,
  style,
}) => {
  const { colors } = useTheme();
  const bg = colors.border;

  if (variant === 'avatar') {
    const dim = height ?? 40;
    return <SkeletonPulse bgColor={bg} style={[{ width: dim, height: dim, borderRadius: dim / 2 }, style]} />;
  }

  if (variant === 'card') {
    return (
      <View style={[styles.cardContainer, style]} accessibilityLabel="Loading content">
        <SkeletonPulse bgColor={bg} style={{ width: '100%', height: height ?? 140, borderRadius: 12 }} />
        <SkeletonPulse bgColor={bg} style={[styles.cardLine, { width: '70%' }]} />
        <SkeletonPulse bgColor={bg} style={[styles.cardLine, { width: '50%' }]} />
      </View>
    );
  }

  if (variant === 'list') {
    return (
      <View style={style} accessibilityLabel="Loading list">
        {Array.from({ length: count }).map((_, i) => (
          <View key={i} style={styles.listRow}>
            <SkeletonPulse bgColor={bg} style={{ width: 40, height: 40, borderRadius: 20 }} />
            <View style={styles.listLines}>
              <SkeletonPulse bgColor={bg} style={{ width: '80%', height: 14, borderRadius: 4 }} />
              <SkeletonPulse bgColor={bg} style={{ width: '50%', height: 12, borderRadius: 4, marginTop: 6 }} />
            </View>
          </View>
        ))}
      </View>
    );
  }

  return (
    <View style={style} accessibilityLabel="Loading text">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonPulse
          key={i}
          bgColor={bg}
          style={{
            width: width ?? (i === count - 1 ? '60%' : '100%'),
            height: height ?? 14,
            borderRadius: borderRadius ?? 4,
            marginBottom: i < count - 1 ? 8 : 0,
          }}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: { gap: 10 },
  cardLine: { height: 14, borderRadius: 4 },
  listRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  listLines: { flex: 1, marginLeft: 12 },
});

export default Skeleton;
