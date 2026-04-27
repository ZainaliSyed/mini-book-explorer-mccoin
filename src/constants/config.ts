/**
 * App-wide configuration constants.
 *
 * Centralizing these values keeps the rest of the codebase free of magic
 * numbers and lets us swap out behavior (timeouts, page sizes, fallback queries)
 * from a single location.
 */

export const API_CONFIG = {
  BASE_URL: 'https://openlibrary.org',
  COVERS_URL: 'https://covers.openlibrary.org',
  TIMEOUT_MS: 15000,
} as const;

export const PAGINATION = {
  PAGE_SIZE: 20,
  END_REACHED_THRESHOLD: 0.5,
  INITIAL_NUM_TO_RENDER: 10,
  WINDOW_SIZE: 10,
} as const;

export const SEARCH = {
  DEBOUNCE_MS: 300,
  DEFAULT_QUERY: 'bestsellers',
  MIN_QUERY_LENGTH: 1,
} as const;

export const STORAGE_KEYS = {
  BOOKMARKS: '@mini-book-explorer/bookmarks',
} as const;

export const STRINGS = {
  APP_TITLE: 'Mini Book Explorer',
  SEARCH_PLACEHOLDER: 'Search books, authors, subjects…',
  EMPTY_TITLE: 'No books found',
  EMPTY_SUBTITLE: 'Try a different search term — like an author or subject.',
  ERROR_TITLE: 'Something went wrong',
  ERROR_RETRY: 'Try again',
  BOOKMARK_ADD: 'Add bookmark',
  BOOKMARK_REMOVE: 'Remove bookmark',
  BOOKMARKED: 'Bookmarked',
  NOT_BOOKMARKED: 'Bookmark',
  AUTHOR_UNKNOWN: 'Unknown author',
  YEAR_UNKNOWN: 'Year unknown',
  AUTHORS_AND_MORE: (count: number) => ` +${count} more`,
  AUTHORED_BY: 'by',
  SECTION_SUBJECTS: 'Subjects',
  SECTION_LANGUAGES: 'Languages',
  SECTION_PUBLISHERS: 'Publishers',
  SECTION_KEY: 'Key',
  COVER_PLACEHOLDER_LABEL: 'No cover available',
} as const;
