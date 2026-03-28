import React from 'react';
import { TouchableOpacity, Text, View, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from '../theme/ThemeContext';

interface ChipProps {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  onDelete?: () => void;
  color?: string;
  style?: ViewStyle;
}

const Chip: React.FC<ChipProps> = ({ label, selected = false, onPress, onDelete, color, style }) => {
  const { colors } = useTheme();
  const chipColor = color ?? colors.primary;

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      disabled={!onPress}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      accessibilityLabel={label}
      style={[
        styles.chip,
        {
          backgroundColor: selected ? chipColor : 'transparent',
          borderColor: chipColor,
        },
        style,
      ]}
    >
      <Text
        style={[
          styles.label,
          { color: selected ? '#FFFFFF' : chipColor },
        ]}
      >
        {label}
      </Text>
      {onDelete && (
        <TouchableOpacity
          onPress={onDelete}
          hitSlop={{ top: 8, bottom: 8, left: 4, right: 8 }}
          accessibilityLabel={`Remove ${label}`}
          style={styles.deleteBtn}
        >
          <Text style={[styles.deleteText, { color: selected ? '#FFFFFF' : chipColor }]}>
            x
          </Text>
        </TouchableOpacity>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 14,
    alignSelf: 'flex-start',
  },
  label: {
    fontSize: 13,
    fontWeight: '500',
  },
  deleteBtn: {
    marginLeft: 6,
  },
  deleteText: {
    fontSize: 14,
    fontWeight: '700',
  },
});

export default Chip;
