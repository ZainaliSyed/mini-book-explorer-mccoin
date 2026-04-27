import { useMemo } from 'react';
import { useColorScheme } from 'react-native';

import { darkPalette, lightPalette } from './colors';
import { radii, spacing } from './spacing';
import { typography } from './typography';

import type { ThemeColors } from './colors';

export type Theme = {
  colors: ThemeColors;
  spacing: typeof spacing;
  radii: typeof radii;
  typography: typeof typography;
  isDark: boolean;
};

const buildTheme = (isDark: boolean): Theme => ({
  colors: isDark ? darkPalette : lightPalette,
  spacing,
  radii,
  typography,
  isDark,
});

const lightTheme = buildTheme(false);
const darkTheme = buildTheme(true);

/**
 * Resolves the current theme based on the device color scheme.
 *
 * Memoized so consumers using selector-style props (e.g. inside StyleSheet
 * factories) do not pay for an object allocation on every render.
 */
export const useTheme = (): Theme => {
  const scheme = useColorScheme();
  return useMemo(() => (scheme === 'dark' ? darkTheme : lightTheme), [scheme]);
};

export { darkPalette, lightPalette, radii, spacing, typography };
export type { ThemeColors } from './colors';
