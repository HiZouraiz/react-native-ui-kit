import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  ActivityIndicator,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import { useTheme } from '../theme/ThemeContext';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  debounceMs?: number;
  loading?: boolean;
  style?: ViewStyle;
}

const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChangeText,
  placeholder = 'Search...',
  debounceMs = 300,
  loading = false,
  style,
}) => {
  const { colors } = useTheme();
  const [localValue, setLocalValue] = useState(value);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  const handleChange = useCallback(
    (text: string) => {
      setLocalValue(text);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        onChangeText(text);
      }, debounceMs);
    },
    [onChangeText, debounceMs]
  );

  const handleClear = () => {
    setLocalValue('');
    onChangeText('');
  };

  return (
    <View
      style={[styles.container, { backgroundColor: colors.surface, borderColor: colors.border }, style]}
      accessibilityRole="search"
    >
      <Text style={[styles.icon, { color: colors.textSecondary }]}>&#x1F50D;</Text>
      <TextInput
        value={localValue}
        onChangeText={handleChange}
        placeholder={placeholder}
        placeholderTextColor={colors.textSecondary}
        style={[styles.input, { color: colors.text }]}
        accessibilityLabel="Search input"
        returnKeyType="search"
      />
      {loading && <ActivityIndicator size="small" color={colors.primary} style={styles.loader} />}
      {localValue.length > 0 && !loading && (
        <TouchableOpacity onPress={handleClear} accessibilityLabel="Clear search" style={styles.clear}>
          <Text style={{ color: colors.textSecondary, fontSize: 18 }}>x</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 44,
  },
  icon: { fontSize: 16, marginRight: 8 },
  input: { flex: 1, fontSize: 15, paddingVertical: 0 },
  loader: { marginLeft: 8 },
  clear: { marginLeft: 8, padding: 4 },
});

export default SearchBar;
