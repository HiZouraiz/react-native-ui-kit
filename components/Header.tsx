import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ViewStyle, Platform } from 'react-native';
import { useTheme } from '../theme/ThemeContext';

interface HeaderProps {
  title: string;
  onBack?: () => void;
  rightActions?: React.ReactNode;
  transparent?: boolean;
  style?: ViewStyle;
}

const Header: React.FC<HeaderProps> = ({ title, onBack, rightActions, transparent = false, style }) => {
  const { colors } = useTheme();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: transparent ? 'transparent' : colors.background,
          borderBottomColor: transparent ? 'transparent' : colors.border,
        },
        style,
      ]}
      accessibilityRole="header"
    >
      <View style={styles.left}>
        {onBack && (
          <TouchableOpacity
            onPress={onBack}
            hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
            accessibilityRole="button"
            accessibilityLabel="Go back"
            style={styles.backBtn}
          >
            <Text style={[styles.backArrow, { color: colors.text }]}>&#8592;</Text>
          </TouchableOpacity>
        )}
      </View>
      <Text
        style={[styles.title, { color: colors.text }]}
        numberOfLines={1}
        accessibilityRole="header"
      >
        {title}
      </Text>
      <View style={styles.right}>{rightActions}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 56,
    paddingHorizontal: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    paddingTop: Platform.OS === 'ios' ? 0 : 0,
  },
  left: { width: 48, alignItems: 'flex-start' },
  right: { width: 48, alignItems: 'flex-end' },
  backBtn: { padding: 4 },
  backArrow: { fontSize: 22, fontWeight: '500' },
  title: {
    flex: 1,
    fontSize: 17,
    fontWeight: '600',
    textAlign: 'center',
  },
});

export default Header;
