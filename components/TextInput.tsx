import React, { useState } from 'react';
import {
  View,
  TextInput as RNTextInput,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInputProps as RNTextInputProps,
  ViewStyle,
} from 'react-native';
import { useTheme } from '../theme/ThemeContext';

interface TextInputProps extends Omit<RNTextInputProps, 'style'> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  secureTextEntry?: boolean;
  showSecureToggle?: boolean;
  maxCharacters?: number;
  containerStyle?: ViewStyle;
}

const TextInput: React.FC<TextInputProps> = ({
  label,
  error,
  helperText,
  leftIcon,
  rightIcon,
  secureTextEntry: secureProp = false,
  showSecureToggle = false,
  maxCharacters,
  containerStyle,
  value,
  multiline,
  ...rest
}) => {
  const { colors } = useTheme();
  const [secureVisible, setSecureVisible] = useState(!secureProp);
  const borderColor = error ? colors.error : colors.border;
  const charCount = value?.length ?? 0;

  return (
    <View style={[styles.container, containerStyle]} accessibilityRole="none">
      {label && <Text style={[styles.label, { color: colors.text }]}>{label}</Text>}
      <View
        style={[
          styles.inputRow,
          {
            borderColor,
            backgroundColor: colors.surface,
            minHeight: multiline ? 80 : 44,
          },
        ]}
      >
        {leftIcon && <View style={styles.iconLeft}>{leftIcon}</View>}
        <RNTextInput
          value={value}
          secureTextEntry={secureProp && !secureVisible}
          multiline={multiline}
          placeholderTextColor={colors.textSecondary}
          accessibilityLabel={label}
          accessibilityHint={helperText}
          style={[
            styles.input,
            {
              color: colors.text,
              textAlignVertical: multiline ? 'top' : 'center',
            },
          ]}
          {...rest}
        />
        {showSecureToggle && secureProp && (
          <TouchableOpacity
            onPress={() => setSecureVisible((v) => !v)}
            accessibilityLabel={secureVisible ? 'Hide password' : 'Show password'}
            style={styles.iconRight}
          >
            <Text style={{ color: colors.textSecondary, fontSize: 13 }}>
              {secureVisible ? 'Hide' : 'Show'}
            </Text>
          </TouchableOpacity>
        )}
        {rightIcon && <View style={styles.iconRight}>{rightIcon}</View>}
      </View>
      <View style={styles.footer}>
        {error ? (
          <Text style={[styles.helper, { color: colors.error }]}>{error}</Text>
        ) : helperText ? (
          <Text style={[styles.helper, { color: colors.textSecondary }]}>{helperText}</Text>
        ) : (
          <View />
        )}
        {maxCharacters !== undefined && (
          <Text
            style={[
              styles.helper,
              { color: charCount > maxCharacters ? colors.error : colors.textSecondary },
            ]}
          >
            {charCount}/{maxCharacters}
          </Text>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { marginBottom: 16 },
  label: { fontSize: 14, fontWeight: '500', marginBottom: 6 },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
  },
  input: { flex: 1, fontSize: 15, paddingVertical: 10 },
  iconLeft: { marginRight: 8 },
  iconRight: { marginLeft: 8 },
  footer: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 4 },
  helper: { fontSize: 12 },
});

export default TextInput;
