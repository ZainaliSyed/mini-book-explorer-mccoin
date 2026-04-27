/**
 * Spacing scale used for paddings, margins, and gaps.
 *
 * The numeric scale matches a 4px base grid which keeps layouts visually
 * consistent across screens.
 */

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export type Spacing = typeof spacing;

export const radii = {
  sm: 6,
  md: 10,
  lg: 14,
  xl: 20,
  pill: 999,
} as const;

export type Radii = typeof radii;
