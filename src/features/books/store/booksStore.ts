import { create } from 'zustand';

import { PAGINATION, SEARCH } from '@/constants/config';
import { isCancelledError, normalizeError } from '@/utils/errors';
import { logger } from '@/utils/logger';

import { booksService } from '../services/booksService';

import type { Book } from '../types/book.types';

type BooksState = {
  books: Book[];
  isLoading: boolean;
  isLoadingMore: boolean;
  isRefreshing: boolean;
  error: string | null;
  query: string;
  page: number;
  hasMore: boolean;
  totalFound: number;

  setQuery: (q: string) => void;
  fetchBooks: (reset?: boolean) => Promise<void>;
  refresh: () => Promise<void>;
  loadMore: () => Promise<void>;
  reset: () => void;
};

const INITIAL_PAGE = 1;

const initialState = {
  books: [] as Book[],
  isLoading: false,
  isLoadingMore: false,
  isRefreshing: false,
  error: null as string | null,
  query: '',
  page: INITIAL_PAGE,
  hasMore: true,
  totalFound: 0,
};

/**
 * Holds the in-memory results of the current Open Library search.
 *
 * - The store owns its own `AbortController` so that any in-flight request is
 *   cancelled when a new search is kicked off (see `fetchBooks`/`reset`).
 * - This store is intentionally **not** persisted — search results should
 *   re-hydrate from the network on launch so users always see fresh data.
 *
 * Components should subscribe via narrow selectors
 * (`useBooksStore(s => s.books)`) to avoid re-renders on unrelated changes.
 */
let activeController: AbortController | null = null;

const cancelInFlight = (): void => {
  if (activeController) {
    activeController.abort();
    activeController = null;
  }
};

export const useBooksStore = create<BooksState>()((set, get) => ({
  ...initialState,

  setQuery: (query: string): void => {
    set({ query });
  },

  fetchBooks: async (reset = true): Promise<void> => {
    const { query } = get();
    const effectiveQuery = query.trim().length > 0 ? query.trim() : SEARCH.DEFAULT_QUERY;

    cancelInFlight();
    const controller = new AbortController();
    activeController = controller;

    set({
      isLoading: reset,
      isLoadingMore: !reset,
      error: null,
      ...(reset ? { books: [], page: INITIAL_PAGE, hasMore: true, totalFound: 0 } : {}),
    });

    try {
      const result = await booksService.search({
        query: effectiveQuery,
        page: reset ? INITIAL_PAGE : get().page,
        limit: PAGINATION.PAGE_SIZE,
        signal: controller.signal,
      });

      if (controller.signal.aborted) {
        return;
      }

      set(state => ({
        books: reset ? result.books : [...state.books, ...result.books],
        hasMore: result.hasMore,
        totalFound: result.totalFound,
        page: reset ? INITIAL_PAGE + 1 : state.page + 1,
        isLoading: false,
        isLoadingMore: false,
        error: null,
      }));
    } catch (error) {
      if (isCancelledError(error)) {
        return;
      }

      const normalized = normalizeError(error);
      logger.error('booksStore', 'fetchBooks failed', normalized);
      set({
        isLoading: false,
        isLoadingMore: false,
        error: normalized.message,
      });
    } finally {
      if (activeController === controller) {
        activeController = null;
      }
    }
  },

  refresh: async (): Promise<void> => {
    set({ isRefreshing: true });
    try {
      await get().fetchBooks(true);
    } finally {
      set({ isRefreshing: false });
    }
  },

  loadMore: async (): Promise<void> => {
    const { isLoading, isLoadingMore, hasMore } = get();
    if (isLoading || isLoadingMore || !hasMore) {
      return;
    }
    await get().fetchBooks(false);
  },

  reset: (): void => {
    cancelInFlight();
    set({ ...initialState });
  },
}));
