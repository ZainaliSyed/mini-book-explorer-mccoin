import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import { STORAGE_KEYS } from '@/constants/config';
import { logger } from '@/utils/logger';
import { zustandStorage } from '@/utils/storage';

import type { Book } from '../types/book.types';

type BookmarksState = {
  bookmarks: Record<string, Book>;
  hasHydrated: boolean;

  toggleBookmark: (book: Book) => void;
  isBookmarked: (key: string) => boolean;
  clearAll: () => void;
  setHasHydrated: (value: boolean) => void;
};

/**
 * Persisted bookmarks store.
 *
 * - Uses a `Record<string, Book>` (rather than an array) so add/remove/lookup
 *   are O(1) and JSON serialization stays stable.
 * - `hasHydrated` lets the UI distinguish "no bookmarks yet" from "still
 *   loading from disk", which prevents a flash of incorrect state.
 */
export const useBookmarksStore = create<BookmarksState>()(
  persist(
    (set, get) => ({
      bookmarks: {},
      hasHydrated: false,

      toggleBookmark: (book: Book): void => {
        set(state => {
          const next = { ...state.bookmarks };
          if (next[book.key]) {
            delete next[book.key];
          } else {
            next[book.key] = book;
          }
          return { bookmarks: next };
        });
      },

      isBookmarked: (key: string): boolean => Boolean(get().bookmarks[key]),

      clearAll: (): void => {
        set({ bookmarks: {} });
      },

      setHasHydrated: (value: boolean): void => {
        set({ hasHydrated: value });
      },
    }),
    {
      name: STORAGE_KEYS.BOOKMARKS,
      storage: zustandStorage,
      partialize: state => ({ bookmarks: state.bookmarks }),
      onRehydrateStorage: () => (state, error) => {
        if (error) {
          logger.error('bookmarksStore', 'rehydrate failed', error);
        }
        state?.setHasHydrated(true);
      },
      version: 1,
    },
  ),
);

/** Stable selector for the bookmark count. */
export const selectBookmarkCount = (state: BookmarksState): number =>
  Object.keys(state.bookmarks).length;
