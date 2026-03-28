export interface ColorPalette {
  background: string;
  surface: string;
  text: string;
  textSecondary: string;
  primary: string;
  secondary: string;
  success: string;
  error: string;
  warning: string;
  border: string;
  card: string;
}

export const lightColors: ColorPalette = {
  background: '#FFFFFF',
  surface: '#F8F9FA',
  text: '#1A1A2E',
  textSecondary: '#6B7280',
  primary: '#3B82F6',
  secondary: '#8B5CF6',
  success: '#10B981',
  error: '#EF4444',
  warning: '#F59E0B',
  border: '#E5E7EB',
  card: '#FFFFFF',
};

export const darkColors: ColorPalette = {
  background: '#0F172A',
  surface: '#1E293B',
  text: '#F1F5F9',
  textSecondary: '#94A3B8',
  primary: '#60A5FA',
  secondary: '#A78BFA',
  success: '#34D399',
  error: '#F87171',
  warning: '#FBBF24',
  border: '#334155',
  card: '#1E293B',
};
