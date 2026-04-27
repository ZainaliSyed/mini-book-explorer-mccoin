/**
 * Centralized URL paths for the Open Library API.
 *
 * Kept as plain string builders (no template literals scattered across the
 * codebase) so changes — adding `language` filters, version bumps, etc. —
 * happen in one place.
 */

export const ENDPOINTS = {
  search: '/search.json',
  cover: (coverId: number, size: 'S' | 'M' | 'L' = 'L'): string => `/b/id/${coverId}-${size}.jpg`,
} as const;
