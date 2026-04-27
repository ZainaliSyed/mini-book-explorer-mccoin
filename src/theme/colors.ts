/**
 * Centralized color palette.
 *
 * Light and dark variants share the same semantic keys so consuming code can
 * pick a palette via `useColorScheme()` without conditionals at the call site.
 */

type Palette = {
  background: string;
  surface: string;
  surfaceMuted: string;
  border: string;
  primary: string;
  primaryMuted: string;
  textPrimary: string;
  textSecondary: string;
  textInverse: string;
  textMuted: string;
  accent: string;
  warning: string;
  danger: string;
  success: string;
  shadow: string;
  overlay: string;
};

export const lightPalette: Palette = {
  background: '#F7F7FB',
  surface: '#FFFFFF',
  surfaceMuted: '#EFEFF5',
  border: '#E2E2EA',
  primary: '#3B5BDB',
  primaryMuted: '#DCE3FB',
  textPrimary: '#0F1226',
  textSecondary: '#3F4156',
  textInverse: '#FFFFFF',
  textMuted: '#6B6E83',
  accent: '#F59F00',
  warning: '#E8A33D',
  danger: '#E03131',
  success: '#2F9E44',
  shadow: 'rgba(15, 18, 38, 0.08)',
  overlay: 'rgba(15, 18, 38, 0.45)',
};

export const darkPalette: Palette = {
  background: '#0E1020',
  surface: '#171A2E',
  surfaceMuted: '#222542',
  border: '#2D3052',
  primary: '#7C9CF7',
  primaryMuted: '#1F2A55',
  textPrimary: '#F4F5FB',
  textSecondary: '#C2C4D6',
  textInverse: '#0F1226',
  textMuted: '#8B8FAA',
  accent: '#FFC95C',
  warning: '#F9C26F',
  danger: '#FF6B6B',
  success: '#69DB7C',
  shadow: 'rgba(0, 0, 0, 0.45)',
  overlay: 'rgba(0, 0, 0, 0.55)',
};

export type ThemeColors = Palette;
