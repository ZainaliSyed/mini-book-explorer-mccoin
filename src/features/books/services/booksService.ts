import { apiClient } from '@/api/client';
import { ENDPOINTS } from '@/api/endpoints';
import { API_CONFIG, PAGINATION } from '@/constants/config';

import type {
  Book,
  OpenLibraryDoc,
  OpenLibrarySearchResponse,
  SearchBooksParams,
  SearchBooksResult,
} from '../types/book.types';

/**
 * Builds a public-facing cover URL.
 *
 * Returns `undefined` when no `coverId` is available so callers can branch on
 * the absence rather than rendering a broken image.
 */
export const buildCoverUrl = (coverId?: number, size: 'S' | 'M' | 'L' = 'L'): string | undefined =>
  typeof coverId === 'number'
    ? `${API_CONFIG.COVERS_URL}${ENDPOINTS.cover(coverId, size)}`
    : undefined;

/**
 * Maps a raw Open Library `doc` into our normalized {@link Book}.
 *
 * Open Library frequently returns docs without a `title` (especially for
 * obscure works), so we fall back to a sentinel string and let the UI handle
 * it. Empty arrays are filtered to `undefined` to keep the model honest.
 */
const normalizeDoc = (doc: OpenLibraryDoc): Book => ({
  key: doc.key,
  title: doc.title?.trim() || 'Untitled',
  authorNames: doc.author_name && doc.author_name.length > 0 ? doc.author_name : undefined,
  firstPublishYear: doc.first_publish_year,
  coverId: doc.cover_i,
  subjects: doc.subject && doc.subject.length > 0 ? doc.subject : undefined,
  languages: doc.language && doc.language.length > 0 ? doc.language : undefined,
  publishers: doc.publisher && doc.publisher.length > 0 ? doc.publisher : undefined,
  editionCount: doc.edition_count,
  isbns: doc.isbn && doc.isbn.length > 0 ? doc.isbn : undefined,
});

/**
 * Searches Open Library with pagination support and request cancellation.
 *
 * `signal` should come from an `AbortController` owned by the caller — that
 * makes it trivial to cancel an in-flight request when the user types a new
 * query.
 */
export const searchBooks = async ({
  query,
  page,
  limit = PAGINATION.PAGE_SIZE,
  signal,
}: SearchBooksParams): Promise<SearchBooksResult> => {
  const trimmed = query.trim();
  const response = await apiClient.get<OpenLibrarySearchResponse>(ENDPOINTS.search, {
    params: { q: trimmed, page, limit },
    signal,
  });

  const { numFound, docs } = response.data;
  const books = (docs ?? []).map(normalizeDoc);
  const hasMore = page * limit < numFound;

  return {
    books,
    hasMore,
    totalFound: numFound,
    page,
  };
};

export const booksService = {
  search: searchBooks,
  buildCoverUrl,
} as const;
