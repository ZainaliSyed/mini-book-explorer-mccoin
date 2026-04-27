import type { TextStyle } from 'react-native';

/**
 * Typography scale with semantic names.
 *
 * Sizes follow a 1.25 modular scale; line heights are derived to keep vertical
 * rhythm consistent. Use these instead of hardcoding `fontSize`/`fontWeight`.
 */

type TypographyVariant = Pick<
  TextStyle,
  'fontSize' | 'fontWeight' | 'lineHeight' | 'letterSpacing'
>;

export const typography = {
  display: {
    fontSize: 28,
    fontWeight: '800',
    lineHeight: 34,
    letterSpacing: -0.4,
  },
  h1: {
    fontSize: 22,
    fontWeight: '700',
    lineHeight: 28,
    letterSpacing: -0.2,
  },
  h2: {
    fontSize: 18,
    fontWeight: '700',
    lineHeight: 24,
  },
  body: {
    fontSize: 15,
    fontWeight: '400',
    lineHeight: 22,
  },
  bodyStrong: {
    fontSize: 15,
    fontWeight: '600',
    lineHeight: 22,
  },
  caption: {
    fontSize: 13,
    fontWeight: '400',
    lineHeight: 18,
  },
  captionStrong: {
    fontSize: 13,
    fontWeight: '600',
    lineHeight: 18,
  },
  mono: {
    fontSize: 12,
    fontWeight: '500',
    lineHeight: 16,
    letterSpacing: 0.2,
  },
} as const satisfies Record<string, TypographyVariant>;

export type Typography = typeof typography;
