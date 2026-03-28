import React from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  Pressable,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import { useTheme } from '../theme/ThemeContext';

interface ActionSheetOption {
  label: string;
  onPress: () => void;
  destructive?: boolean;
}

interface ActionSheetProps {
  visible: boolean;
  onClose: () => void;
  options: ActionSheetOption[];
  cancelLabel?: string;
  style?: ViewStyle;
}

const ActionSheet: React.FC<ActionSheetProps> = ({
  visible,
  onClose,
  options,
  cancelLabel = 'Cancel',
  style,
}) => {
  const { colors } = useTheme();

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
      statusBarTranslucent
      accessibilityViewIsModal
    >
      <Pressable style={styles.backdrop} onPress={onClose}>
        <View style={styles.spacer} />
        <Pressable onPress={(e) => e.stopPropagation()}>
          <View style={[styles.sheet, { backgroundColor: colors.card }, style]}>
            {options.map((opt, i) => (
              <TouchableOpacity
                key={i}
                onPress={() => { opt.onPress(); onClose(); }}
                accessibilityRole="button"
                accessibilityLabel={opt.label}
                style={[
                  styles.option,
                  i < options.length - 1 && { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.border },
                ]}
              >
                <Text
                  style={[
                    styles.optionText,
                    { color: opt.destructive ? colors.error : colors.primary },
                  ]}
                >
                  {opt.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          <TouchableOpacity
            onPress={onClose}
            accessibilityRole="button"
            accessibilityLabel={cancelLabel}
            style={[styles.cancelBtn, { backgroundColor: colors.card }]}
          >
            <Text style={[styles.cancelText, { color: colors.text }]}>{cancelLabel}</Text>
          </TouchableOpacity>
        </Pressable>
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
    paddingHorizontal: 10,
    paddingBottom: 34,
  },
  spacer: { flex: 1 },
  sheet: {
    borderRadius: 14,
    overflow: 'hidden',
  },
  option: {
    paddingVertical: 16,
    alignItems: 'center',
  },
  optionText: {
    fontSize: 18,
    fontWeight: '500',
  },
  cancelBtn: {
    marginTop: 8,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
  },
  cancelText: {
    fontSize: 18,
    fontWeight: '600',
  },
});

export default ActionSheet;
