import React, { useEffect, useRef } from 'react';
import { TouchableOpacity, View, Text, Animated, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from '../theme/ThemeContext';

interface RadioOption {
  label: string;
  value: string;
}

interface RadioGroupProps {
  options: RadioOption[];
  selectedValue: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  style?: ViewStyle;
}

const RadioDot: React.FC<{ selected: boolean; color: string }> = ({ selected, color }) => {
  const scale = useRef(new Animated.Value(selected ? 1 : 0)).current;

  useEffect(() => {
    Animated.spring(scale, { toValue: selected ? 1 : 0, useNativeDriver: true, friction: 5 }).start();
  }, [selected, scale]);

  return (
    <Animated.View
      style={[
        styles.dot,
        { backgroundColor: color, transform: [{ scale }] },
      ]}
    />
  );
};

const RadioGroup: React.FC<RadioGroupProps> = ({
  options,
  selectedValue,
  onChange,
  disabled = false,
  style,
}) => {
  const { colors } = useTheme();

  return (
    <View style={style} accessibilityRole="radiogroup">
      {options.map((option) => {
        const selected = option.value === selectedValue;
        return (
          <TouchableOpacity
            key={option.value}
            onPress={() => !disabled && onChange(option.value)}
            activeOpacity={0.7}
            disabled={disabled}
            accessibilityRole="radio"
            accessibilityState={{ selected, disabled }}
            accessibilityLabel={option.label}
            style={[styles.row, { opacity: disabled ? 0.5 : 1 }]}
          >
            <View
              style={[
                styles.circle,
                {
                  borderColor: selected ? colors.primary : colors.border,
                },
              ]}
            >
              <RadioDot selected={selected} color={colors.primary} />
            </View>
            <Text style={[styles.label, { color: colors.text }]}>{option.label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  circle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  label: {
    marginLeft: 10,
    fontSize: 15,
  },
});

export default RadioGroup;
