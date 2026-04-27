import { useCallback } from 'react';

import { selectBookmarkCount, useBookmarksStore } from '../store/bookmarksStore';

import type { Book } from '../types/book.types';

/**
 * Hook over `useBookmarksStore` that returns the data + actions a screen
 * cares about, and shields callers from store-internal helpers like
 * `setHasHydrated`.
 */
export const useBookmarks = () => {
  const bookmarks = useBookmarksStore(s => s.bookmarks);
  const hasHydrated = useBookmarksStore(s => s.hasHydrated);
  const count = useBookmarksStore(selectBookmarkCount);
  const toggleBookmark = useBookmarksStore(s => s.toggleBookmark);
  const clearAll = useBookmarksStore(s => s.clearAll);

  const isBookmarked = useCallback((key: string): boolean => Boolean(bookmarks[key]), [bookmarks]);

  const toggle = useCallback(
    (book: Book): void => {
      toggleBookmark(book);
    },
    [toggleBookmark],
  );

  return {
    bookmarks,
    count,
    hasHydrated,
    isBookmarked,
    toggle,
    clearAll,
  } as const;
};

/**
 * Subscribes to a single book's bookmark state.
 *
 * Components that only need to know "is this one book bookmarked?" should use
 * this so they don't re-render when *any* bookmark changes.
 */
export const useIsBookmarked = (key: string): boolean =>
  useBookmarksStore(s => Boolean(s.bookmarks[key]));
