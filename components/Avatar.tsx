import React from 'react';
import { View, Image, Text, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from '../theme/ThemeContext';

type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

interface AvatarProps {
  uri?: string;
  name?: string;
  size?: AvatarSize;
  statusColor?: string;
  style?: ViewStyle;
}

const SIZES: Record<AvatarSize, number> = { xs: 24, sm: 32, md: 40, lg: 48, xl: 64 };

const getInitials = (name: string): string => {
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return name.slice(0, 2).toUpperCase();
};

const Avatar: React.FC<AvatarProps> = ({ uri, name, size = 'md', statusColor, style }) => {
  const { colors } = useTheme();
  const dim = SIZES[size];
  const fontSize = dim * 0.38;
  const statusDot = dim * 0.28;

  return (
    <View
      style={[styles.wrapper, { width: dim, height: dim }, style]}
      accessibilityRole="image"
      accessibilityLabel={name ? `Avatar of ${name}` : 'Avatar'}
    >
      {uri ? (
        <Image source={{ uri }} style={[styles.image, { width: dim, height: dim, borderRadius: dim / 2 }]} />
      ) : (
        <View
          style={[
            styles.fallback,
            { width: dim, height: dim, borderRadius: dim / 2, backgroundColor: colors.primary },
          ]}
        >
          <Text style={[styles.initials, { fontSize, color: '#FFFFFF' }]}>
            {name ? getInitials(name) : '?'}
          </Text>
        </View>
      )}
      {statusColor && (
        <View
          style={[
            styles.status,
            {
              width: statusDot,
              height: statusDot,
              borderRadius: statusDot / 2,
              backgroundColor: statusColor,
              borderColor: colors.background,
            },
          ]}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: { position: 'relative' },
  image: { resizeMode: 'cover' },
  fallback: { alignItems: 'center', justifyContent: 'center' },
  initials: { fontWeight: '600' },
  status: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    borderWidth: 2,
  },
});

export default Avatar;
