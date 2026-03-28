import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from '../theme/ThemeContext';

type BadgeVariant = 'count' | 'dot';
type BadgeColor = 'primary' | 'success' | 'error' | 'warning';

interface BadgeProps {
  variant?: BadgeVariant;
  color?: BadgeColor;
  value?: number;
  maxValue?: number;
  children?: React.ReactNode;
  style?: ViewStyle;
}

const Badge: React.FC<BadgeProps> = ({
  variant = 'count',
  color = 'error',
  value,
  maxValue = 99,
  children,
  style,
}) => {
  const { colors } = useTheme();
  const bgColor = colors[color];

  const displayValue =
    value !== undefined && value > maxValue ? `${maxValue}+` : value?.toString();

  const badge =
    variant === 'dot' ? (
      <View
        style={[styles.dot, { backgroundColor: bgColor }]}
        accessibilityLabel="New notification"
        accessibilityRole="none"
      />
    ) : (
      <View
        style={[styles.countBadge, { backgroundColor: bgColor }]}
        accessibilityLabel={`${displayValue} notifications`}
        accessibilityRole="none"
      >
        <Text style={styles.countText}>{displayValue}</Text>
      </View>
    );

  if (!children) return <View style={style}>{badge}</View>;

  return (
    <View style={[styles.wrapper, style]}>
      {children}
      <View style={styles.positioned}>{badge}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: { position: 'relative', alignSelf: 'flex-start' },
  positioned: { position: 'absolute', top: -4, right: -4 },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  countBadge: {
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    paddingHorizontal: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  countText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
});

export default Badge;
