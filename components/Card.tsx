import React from 'react';
import {
  View,
  Pressable,
  Image,
  StyleSheet,
  ViewStyle,
  ImageSourcePropType,
} from 'react-native';
import { useTheme } from '../theme/ThemeContext';

type CardVariant = 'default' | 'elevated' | 'outlined';

interface CardProps {
  variant?: CardVariant;
  children: React.ReactNode;
  header?: () => React.ReactNode;
  footer?: () => React.ReactNode;
  image?: ImageSourcePropType;
  imageHeight?: number;
  onPress?: () => void;
  style?: ViewStyle;
}

const Card: React.FC<CardProps> = ({
  variant = 'default',
  children,
  header,
  footer,
  image,
  imageHeight = 160,
  onPress,
  style,
}) => {
  const { colors } = useTheme();

  const variantStyle: ViewStyle =
    variant === 'elevated'
      ? { shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.12, shadowRadius: 8, elevation: 4 }
      : variant === 'outlined'
      ? { borderWidth: 1, borderColor: colors.border }
      : {};

  const content = (
    <View
      style={[styles.card, { backgroundColor: colors.card }, variantStyle, style]}
      accessibilityRole={onPress ? 'button' : 'none'}
    >
      {image && (
        <Image
          source={image}
          style={[styles.image, { height: imageHeight }]}
          resizeMode="cover"
          accessibilityIgnoresInvertColors
        />
      )}
      {header && <View style={styles.section}>{header()}</View>}
      <View style={styles.body}>{children}</View>
      {footer && <View style={[styles.section, styles.footer]}>{footer()}</View>}
    </View>
  );

  if (onPress) {
    return (
      <Pressable onPress={onPress} accessibilityRole="button">
        {content}
      </Pressable>
    );
  }

  return content;
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
  },
  section: {
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  body: {
    padding: 16,
  },
  footer: {
    paddingBottom: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#E5E7EB',
  },
});

export default Card;
