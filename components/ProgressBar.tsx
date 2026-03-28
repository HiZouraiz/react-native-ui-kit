import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from '../theme/ThemeContext';

interface ProgressBarProps {
  value?: number;
  indeterminate?: boolean;
  color?: string;
  trackColor?: string;
  height?: number;
  style?: ViewStyle;
}

const ProgressBar: React.FC<ProgressBarProps> = ({
  value = 0,
  indeterminate = false,
  color,
  trackColor,
  height = 6,
  style,
}) => {
  const { colors } = useTheme();
  const barColor = color ?? colors.primary;
  const bgColor = trackColor ?? colors.border;

  const animWidth = useRef(new Animated.Value(0)).current;
  const shimmerPos = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!indeterminate) {
      const clamped = Math.max(0, Math.min(1, value));
      Animated.timing(animWidth, { toValue: clamped, duration: 300, useNativeDriver: false }).start();
    }
  }, [value, indeterminate, animWidth]);

  useEffect(() => {
    if (indeterminate) {
      const animation = Animated.loop(
        Animated.sequence([
          Animated.timing(shimmerPos, { toValue: 1, duration: 1200, useNativeDriver: false }),
          Animated.timing(shimmerPos, { toValue: 0, duration: 0, useNativeDriver: false }),
        ])
      );
      animation.start();
      return () => animation.stop();
    }
  }, [indeterminate, shimmerPos]);

  const clampedPercent = Math.round(Math.max(0, Math.min(1, value)) * 100);

  return (
    <View
      style={[styles.track, { height, backgroundColor: bgColor, borderRadius: height / 2 }, style]}
      accessibilityRole="progressbar"
      accessibilityValue={indeterminate ? undefined : { min: 0, max: 100, now: clampedPercent }}
      accessibilityLabel={indeterminate ? 'Loading' : `${clampedPercent}% complete`}
    >
      {indeterminate ? (
        <Animated.View
          style={[
            styles.bar,
            {
              height,
              borderRadius: height / 2,
              backgroundColor: barColor,
              width: '30%',
              left: shimmerPos.interpolate({ inputRange: [0, 1], outputRange: ['-30%', '100%'] }),
            },
          ]}
        />
      ) : (
        <Animated.View
          style={[
            styles.bar,
            {
              height,
              borderRadius: height / 2,
              backgroundColor: barColor,
              width: animWidth.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] }),
            },
          ]}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  track: { width: '100%', overflow: 'hidden' },
  bar: { position: 'absolute', top: 0 },
});

export default ProgressBar;
