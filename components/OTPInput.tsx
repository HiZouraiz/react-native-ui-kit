import React, { useRef, useState } from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  NativeSyntheticEvent,
  TextInputKeyPressEventData,
  ViewStyle,
} from 'react-native';
import { useTheme } from '../theme/ThemeContext';

interface OTPInputProps {
  length?: number;
  onComplete: (code: string) => void;
  style?: ViewStyle;
}

const OTPInput: React.FC<OTPInputProps> = ({ length = 6, onComplete, style }) => {
  const { colors } = useTheme();
  const [values, setValues] = useState<string[]>(Array(length).fill(''));
  const refs = useRef<(TextInput | null)[]>([]);

  const handleChange = (text: string, index: number) => {
    // Handle paste
    if (text.length > 1) {
      const digits = text.replace(/[^0-9]/g, '').slice(0, length);
      const newValues = Array(length).fill('');
      digits.split('').forEach((d, i) => {
        newValues[i] = d;
      });
      setValues(newValues);
      if (digits.length === length) {
        onComplete(digits);
        refs.current[length - 1]?.blur();
      } else {
        refs.current[Math.min(digits.length, length - 1)]?.focus();
      }
      return;
    }

    const digit = text.replace(/[^0-9]/g, '');
    const newValues = [...values];
    newValues[index] = digit;
    setValues(newValues);

    if (digit && index < length - 1) {
      refs.current[index + 1]?.focus();
    }

    const code = newValues.join('');
    if (code.length === length && !newValues.includes('')) {
      onComplete(code);
    }
  };

  const handleKeyPress = (e: NativeSyntheticEvent<TextInputKeyPressEventData>, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && !values[index] && index > 0) {
      const newValues = [...values];
      newValues[index - 1] = '';
      setValues(newValues);
      refs.current[index - 1]?.focus();
    }
  };

  return (
    <View style={[styles.container, style]} accessibilityLabel="One-time password input">
      {values.map((val, i) => (
        <TextInput
          key={i}
          ref={(ref) => { refs.current[i] = ref; }}
          value={val}
          onChangeText={(text) => handleChange(text, i)}
          onKeyPress={(e) => handleKeyPress(e, i)}
          keyboardType="number-pad"
          maxLength={i === 0 ? length : 1}
          selectTextOnFocus
          accessibilityLabel={`Digit ${i + 1}`}
          style={[
            styles.cell,
            {
              borderColor: val ? colors.primary : colors.border,
              color: colors.text,
              backgroundColor: colors.surface,
            },
          ]}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
  },
  cell: {
    width: 48,
    height: 56,
    borderWidth: 2,
    borderRadius: 10,
    textAlign: 'center',
    fontSize: 22,
    fontWeight: '600',
  },
});

export default OTPInput;
