/**
 * Domain types for the books feature.
 *
 * The Open Library Search API is famously inconsistent — many fields are
 * optional and arrays may be empty or missing entirely. Modeling that here
 * keeps every consumer honest about doing presence checks instead of relying
 * on accidental truthiness.
 */

export type Book = {
  /** Stable Open Library identifier (e.g. `/works/OL12345W`). Used as React key. */
  key: string;
  title: string;
  authorNames?: string[];
  firstPublishYear?: number;
  coverId?: number;
  subjects?: string[];
  languages?: string[];
  publishers?: string[];
  editionCount?: number;
  isbns?: string[];
};

/**
 * The raw `docs[]` shape returned by `/search.json`.
 *
 * Kept private to the service layer so the rest of the app deals with the
 * normalized {@link Book} type.
 */
export type OpenLibraryDoc = {
  key: string;
  title?: string;
  author_name?: string[];
  first_publish_year?: number;
  cover_i?: number;
  subject?: string[];
  language?: string[];
  publisher?: string[];
  edition_count?: number;
  isbn?: string[];
};

export type OpenLibrarySearchResponse = {
  numFound: number;
  start: number;
  numFoundExact: boolean;
  docs: OpenLibraryDoc[];
};

export type SearchBooksParams = {
  query: string;
  page: number;
  limit?: number;
  signal?: AbortSignal;
};

export type SearchBooksResult = {
  books: Book[];
  hasMore: boolean;
  totalFound: number;
  page: number;
};
