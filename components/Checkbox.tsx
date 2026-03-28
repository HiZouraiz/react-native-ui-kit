import React, { useEffect, useRef } from 'react';
import { TouchableOpacity, View, Text, Animated, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from '../theme/ThemeContext';

interface CheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  indeterminate?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
}

const Checkbox: React.FC<CheckboxProps> = ({
  checked,
  onChange,
  label,
  indeterminate = false,
  disabled = false,
  style,
}) => {
  const { colors } = useTheme();
  const scale = useRef(new Animated.Value(checked ? 1 : 0)).current;

  useEffect(() => {
    Animated.spring(scale, {
      toValue: checked || indeterminate ? 1 : 0,
      useNativeDriver: true,
      friction: 5,
    }).start();
  }, [checked, indeterminate, scale]);

  const isActive = checked || indeterminate;

  return (
    <TouchableOpacity
      onPress={() => !disabled && onChange(!checked)}
      activeOpacity={0.7}
      disabled={disabled}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: indeterminate ? 'mixed' : checked, disabled }}
      accessibilityLabel={label}
      style={[styles.row, { opacity: disabled ? 0.5 : 1 }, style]}
    >
      <View
        style={[
          styles.box,
          {
            borderColor: isActive ? colors.primary : colors.border,
            backgroundColor: isActive ? colors.primary : 'transparent',
          },
        ]}
      >
        <Animated.View style={{ transform: [{ scale }] }}>
          <Text style={styles.check}>
            {indeterminate ? '\u2014' : '\u2713'}
          </Text>
        </Animated.View>
      </View>
      {label && <Text style={[styles.label, { color: colors.text }]}>{label}</Text>}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
  },
  box: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  check: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
    lineHeight: 16,
  },
  label: {
    marginLeft: 10,
    fontSize: 15,
  },
});

export default Checkbox;
