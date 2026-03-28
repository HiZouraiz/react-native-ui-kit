import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from '../theme/ThemeContext';

type DividerOrientation = 'horizontal' | 'vertical';
type DividerStyle = 'solid' | 'dashed';

interface DividerProps {
  orientation?: DividerOrientation;
  label?: string;
  lineStyle?: DividerStyle;
  color?: string;
  thickness?: number;
  style?: ViewStyle;
}

const Divider: React.FC<DividerProps> = ({
  orientation = 'horizontal',
  label,
  lineStyle = 'solid',
  color,
  thickness = 1,
  style,
}) => {
  const { colors } = useTheme();
  const lineColor = color ?? colors.border;

  if (orientation === 'vertical') {
    return (
      <View
        style={[
          styles.vertical,
          {
            width: thickness,
            backgroundColor: lineColor,
            borderStyle: lineStyle,
          },
          style,
        ]}
        accessibilityRole="none"
      />
    );
  }

  if (label) {
    return (
      <View style={[styles.row, style]} accessibilityRole="none">
        <View style={[styles.line, { height: thickness, backgroundColor: lineColor, borderStyle: lineStyle }]} />
        <Text style={[styles.label, { color: colors.textSecondary }]}>{label}</Text>
        <View style={[styles.line, { height: thickness, backgroundColor: lineColor, borderStyle: lineStyle }]} />
      </View>
    );
  }

  return (
    <View
      style={[
        styles.horizontal,
        { height: thickness, backgroundColor: lineColor, borderStyle: lineStyle },
        style,
      ]}
      accessibilityRole="none"
    />
  );
};

const styles = StyleSheet.create({
  horizontal: { width: '100%' },
  vertical: { height: '100%' },
  row: { flexDirection: 'row', alignItems: 'center' },
  line: { flex: 1 },
  label: { marginHorizontal: 12, fontSize: 13, fontWeight: '500' },
});

export default Divider;
