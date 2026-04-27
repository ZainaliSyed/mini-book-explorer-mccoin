import { useCallback, useEffect } from 'react';

import { SEARCH } from '@/constants/config';

import { useDebouncedValue } from './useDebouncedValue';
import { useBooksStore } from '../store/booksStore';

/**
 * Hook abstraction over `useBooksStore`.
 *
 * Exposes only the surface a screen actually needs and centralizes the
 * "debounce the query → fetch" effect so it's not duplicated in every
 * consumer. Components stay declarative: they read state and call
 * `setQuery`/`refresh`/`loadMore` without knowing the store exists.
 */
export const useBooks = () => {
  const books = useBooksStore(s => s.books);
  const isLoading = useBooksStore(s => s.isLoading);
  const isLoadingMore = useBooksStore(s => s.isLoadingMore);
  const isRefreshing = useBooksStore(s => s.isRefreshing);
  const error = useBooksStore(s => s.error);
  const query = useBooksStore(s => s.query);
  const hasMore = useBooksStore(s => s.hasMore);
  const totalFound = useBooksStore(s => s.totalFound);

  const setQuery = useBooksStore(s => s.setQuery);
  const fetchBooks = useBooksStore(s => s.fetchBooks);
  const refresh = useBooksStore(s => s.refresh);
  const loadMore = useBooksStore(s => s.loadMore);

  const debouncedQuery = useDebouncedValue(query, SEARCH.DEBOUNCE_MS);

  useEffect(() => {
    void fetchBooks(true);
  }, [debouncedQuery, fetchBooks]);

  const retry = useCallback(() => {
    void fetchBooks(true);
  }, [fetchBooks]);

  return {
    books,
    isLoading,
    isLoadingMore,
    isRefreshing,
    error,
    query,
    hasMore,
    totalFound,
    setQuery,
    refresh,
    loadMore,
    retry,
  } as const;
};
