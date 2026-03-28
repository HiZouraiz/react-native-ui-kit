import React from 'react';
import {
  Modal as RNModal,
  View,
  Pressable,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ViewStyle,
} from 'react-native';
import { useTheme } from '../theme/ThemeContext';

type ModalPosition = 'center' | 'bottom';
type AnimationType = 'slide' | 'fade';

interface ModalProps {
  visible: boolean;
  onClose: () => void;
  position?: ModalPosition;
  animationType?: AnimationType;
  children: React.ReactNode;
  closeOnBackdrop?: boolean;
  style?: ViewStyle;
}

const Modal: React.FC<ModalProps> = ({
  visible,
  onClose,
  position = 'center',
  animationType = 'fade',
  children,
  closeOnBackdrop = true,
  style,
}) => {
  const { colors } = useTheme();

  return (
    <RNModal
      visible={visible}
      transparent
      animationType={animationType}
      onRequestClose={onClose}
      statusBarTranslucent
      accessibilityViewIsModal
    >
      <Pressable
        style={[styles.backdrop, position === 'bottom' ? styles.justifyEnd : styles.justifyCenter]}
        onPress={closeOnBackdrop ? onClose : undefined}
      >
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <Pressable
            onPress={(e) => e.stopPropagation()}
            style={[
              styles.content,
              {
                backgroundColor: colors.card,
                borderTopLeftRadius: 16,
                borderTopRightRadius: 16,
                borderBottomLeftRadius: position === 'bottom' ? 0 : 16,
                borderBottomRightRadius: position === 'bottom' ? 0 : 16,
              },
              position === 'bottom' && styles.bottomSheet,
              style,
            ]}
            accessibilityRole="none"
          >
            {position === 'bottom' && <View style={[styles.handle, { backgroundColor: colors.border }]} />}
            {children}
          </Pressable>
        </KeyboardAvoidingView>
      </Pressable>
    </RNModal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingHorizontal: 16,
  },
  justifyCenter: { justifyContent: 'center' },
  justifyEnd: { justifyContent: 'flex-end', paddingHorizontal: 0 },
  content: {
    padding: 20,
    minHeight: 100,
  },
  bottomSheet: {
    width: '100%',
    paddingBottom: 34,
  },
  handle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 12,
  },
});

export default Modal;
