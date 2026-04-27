# Mini Book Explorer

## 1. Overview

Mini Book Explorer is a small, production-grade React Native app that lets you
search the [Open Library](https://openlibrary.org/) catalogue, browse paginated
results with pull-to-refresh, dive into a detail view for each book, and
bookmark favourites that survive an app kill/relaunch.

It was built as a take-home assessment, but treated like a real product:
strict TypeScript, feature-first architecture, dedicated networking layer,
narrow Zustand selectors, defensive UI states, and accessible components.

## 2. Demo

### Walkthrough Video

[Watch the Loom demo](https://www.loom.com/share/ad28457eba10458ea2c318045d4260ce)

### Screenshots

<p align="center">
  <img src="./docs/screenshots/home.png" alt="Home screen with search and book list" width="260" />
  <img src="./docs/screenshots/detail.png" alt="Book detail screen with bookmark state" width="260" />
  <img src="./docs/screenshots/no-results.png" alt="No-results state for unmatched query" width="260" />
</p>

## 3. Tech Stack

| Library                                     | Version     | Why                                                                      |
| ------------------------------------------- | ----------- | ------------------------------------------------------------------------ |
| `react-native`                              | `0.85.0`    | Latest stable, New Architecture, Hermes V1.                              |
| `react`                                     | `19.2.x`    | Required by RN 0.85.                                                     |
| `typescript`                                | `^5.8.x`    | `strict` + `noUncheckedIndexedAccess` for senior-level type safety.      |
| `@react-navigation/native`                  | `^7.x`      | The de-facto standard for navigation in RN.                              |
| `@react-navigation/native-stack`            | `^7.x`      | Native iOS/Android stack — better perf and gestures than the JS stack.   |
| `react-native-screens`                      | `^4.x`      | Required by native-stack; reduces memory and improves transitions.       |
| `react-native-safe-area-context`            | `^5.x`      | Reliable safe-area insets across notches/dynamic islands.                |
| `react-native-gesture-handler`              | `^2.x`      | Native gesture system used by navigation transitions.                    |
| `zustand`                                   | `^5.x`      | Tiny, ergonomic state container with first-class TypeScript & persist.   |
| `axios`                                     | `^1.7.x`    | Mature HTTP client with interceptors and `AbortController` support.      |
| `@react-native-async-storage/async-storage` | `^2.x`      | The standard async key-value store on RN.                                |
| `react-native-vector-icons`                 | `^10.x`     | Battle-tested icon set (we use MaterialCommunityIcons).                  |
| `eslint` + `@react-native/eslint-config`    | `^8 / 0.85` | RN-flavoured lint baseline.                                              |
| `eslint-plugin-import`                      | `^2.31.x`   | Enforces the project's import ordering rules.                            |
| `prettier`                                  | `2.8.x`     | Consistent formatting on every commit.                                   |
| `husky` + `lint-staged`                     | `^9 / ^15`  | Run `eslint --fix` and `prettier --write` automatically on staged files. |

## 4. Architecture Decisions

### Feature-first folder structure

Code is organized by **feature**, not by technical role:

```
src/features/books/
├── hooks/        # screen-facing hooks (debounce, useBooks, useBookmarks)
├── screens/      # Home + BookDetail
├── services/     # API access for the books domain
├── store/        # Zustand stores
└── types/        # domain types
```

When the app grows (a `users` feature, a `lists` feature, …) each new feature
is a self-contained slice. Cross-cutting code lives in `components/common`,
`theme/`, `utils/`, etc.

### Dedicated services layer

Stores never call `axios` directly. Every network access goes through
`features/books/services/booksService.ts`, which:

- normalizes the raw Open Library `docs[]` shape into our domain `Book` type,
- accepts an `AbortSignal` for cancellation,
- exposes a `buildCoverUrl` helper so the UI never hand-builds image URLs.

This makes the store testable in isolation (mock the service, not axios) and
keeps API quirks (404 covers, missing fields) contained.

### Custom hooks abstraction over stores

Screens consume `useBooks()` and `useBookmarks()` rather than reaching into
Zustand. The hooks:

- read state through narrow selectors (`s => s.books`, etc.) so a change to
  `error` does not re-render a list that only cares about `books`,
- own the "debounce → fetch" effect once instead of duplicating it,
- return a small, screen-friendly surface so screens stay declarative.

If we ever migrate from Zustand to React Query (or anything else), only the
hook implementations change — screens stay the same.

## 5. Why Zustand over Redux Toolkit

For an app of this scope, Zustand is the right tool:

- **Significantly less boilerplate**: no actions, reducers, slices, or
  `dispatch`. The store _is_ the state and the actions.
- **First-class TypeScript ergonomics**: selectors infer their return types
  automatically; no `RootState`/`AppDispatch` plumbing.
- **Built-in `persist` middleware**: pairs cleanly with AsyncStorage via
  `createJSONStorage` — used here for bookmark persistence.
- **Smaller bundle footprint**: ~1 KB gzipped vs RTK's much larger surface.
- **No provider tree pollution**: no `<Provider>` wrapper needed; stores can
  even be read from outside React (e.g. inside utility functions).
- For an app of this scope, RTK is over-engineering — its features (entity
  adapters, RTK Query) shine in larger codebases.

## 6. Folder Structure

```
mini-book-explorer/
├── android/                          # Android native project
├── ios/                              # iOS native project
├── src/
│   ├── api/
│   │   ├── client.ts                 # Configured axios instance + interceptors
│   │   └── endpoints.ts              # Centralized URL paths
│   ├── components/
│   │   ├── common/                   # Reusable UI primitives
│   │   │   ├── Button.tsx
│   │   │   ├── EmptyState.tsx
│   │   │   ├── ErrorBoundary.tsx
│   │   │   ├── ErrorView.tsx
│   │   │   ├── Loader.tsx
│   │   │   ├── SearchBar.tsx
│   │   │   └── index.ts
│   │   └── books/                    # Domain UI components
│   │       ├── BookCard.tsx
│   │       ├── BookCover.tsx
│   │       ├── BookmarkButton.tsx
│   │       └── index.ts
│   ├── constants/
│   │   └── config.ts                 # All magic numbers & strings live here
│   ├── features/
│   │   └── books/
│   │       ├── hooks/                # useBooks, useBookmarks, useDebouncedValue
│   │       ├── screens/              # HomeScreen, BookDetailScreen
│   │       ├── services/             # booksService.ts
│   │       ├── store/                # booksStore.ts, bookmarksStore.ts
│   │       └── types/                # book.types.ts
│   ├── navigation/
│   │   ├── RootNavigator.tsx         # Native stack
│   │   └── types.ts                  # RootStackParamList + global augmentation
│   ├── theme/
│   │   ├── colors.ts                 # Light + dark palettes
│   │   ├── spacing.ts                # 4 px scale + radii
│   │   ├── typography.ts             # Semantic type scale
│   │   └── index.ts                  # `useTheme()` hook
│   ├── utils/
│   │   ├── errors.ts                 # ApiError + normalizeError
│   │   ├── logger.ts                 # __DEV__-only console wrapper
│   │   └── storage.ts                # Zustand AsyncStorage adapter
│   └── App.tsx                       # SafeAreaProvider + Gesture + ErrorBoundary + Nav
├── __tests__/
├── .eslintrc.js
├── .prettierrc.js
├── .editorconfig
├── babel.config.js                   # module-resolver for @/ aliases
├── tsconfig.json                     # strict + noUncheckedIndexedAccess + paths
├── package.json
└── README.md
```

## 7. Setup

### Prerequisites

- **Node** ≥ 22.11
- **Yarn** (Berry / 3.x or classic — both work)
- **Watchman** (`brew install watchman`)
- **Xcode** ≥ 15 with the iOS 17+ simulator runtimes
- **CocoaPods** (`gem install cocoapods` or `bundle install`)
- **Android Studio** with **Android SDK 34** + an emulator or a connected device
- **Java 17** (matches the RN 0.85 toolchain)

### Install

```bash
yarn install
```

### iOS

```bash
cd ios
bundle install      # only the first time
bundle exec pod install
cd ..
yarn ios
```

### Android

```bash
yarn android
```

The first Gradle/Cocoapods build can take several minutes — subsequent runs
are incremental.

## 8. Scripts

| Script              | What it does                                                                       |
| ------------------- | ---------------------------------------------------------------------------------- |
| `yarn ios`          | Build + launch the iOS app in the default simulator.                               |
| `yarn android`      | Build + launch the Android app on the active emulator/device.                      |
| `yarn start`        | Start the Metro bundler.                                                           |
| `yarn lint`         | Run ESLint over the project with `--max-warnings=0` (CI-grade strictness).         |
| `yarn lint:fix`     | Auto-fix ESLint issues where possible.                                             |
| `yarn typecheck`    | `tsc --noEmit` — passes with 0 errors under `strict` + `noUncheckedIndexedAccess`. |
| `yarn format`       | Run Prettier over the source tree.                                                 |
| `yarn format:check` | Verify formatting (useful in CI).                                                  |
| `yarn test`         | Run Jest tests.                                                                    |
| `yarn prepare`      | Husky bootstrap (runs automatically after `yarn install`).                         |

## 9. Challenges Faced

### Open Library returns inconsistent shapes

Many `docs[]` are missing `title`, `author_name`, `cover_i`, etc., and arrays
are sometimes empty rather than absent. We handle this with a strict optional
domain type (`Book`) and a `normalizeDoc` mapper in the service layer that
collapses empty arrays to `undefined` and falls back to a sentinel `'Untitled'`
when the title is missing. The UI then branches cleanly on presence.

### Cover images frequently 404

The Open Library covers CDN happily returns 404 / blank responses for old or
obscure works. `BookCover` defends against this twice: first by checking
whether `coverId` is even defined, then by listening on `<Image onError>` and
flipping to a placeholder icon. Result: no broken image glyphs anywhere.

### Persisting Zustand to AsyncStorage

Zustand's `persist` middleware needs a `StateStorage`-shaped adapter, and
silent failures are notoriously hard to diagnose. `utils/storage.ts` wraps
AsyncStorage with try/catch + logger reporting and pipes it through
`createJSONStorage`, while `bookmarksStore` exposes `hasHydrated` so the UI
can distinguish "no bookmarks yet" from "still loading".

### Cancelling in-flight requests when the user types fast

Without cancellation, results from yesterday's query can race ahead of
results from today's keystroke. The store owns a single mutable
`AbortController` reference; every call to `fetchBooks` aborts the previous
controller before issuing a new request. The error normalizer recognizes
`CanceledError` / `ERR_CANCELED` and short-circuits silently so users never
see a "request cancelled" toast.

### Type-safe navigation params

React Navigation's `useNavigation()` is generic-but-not-default-typed. We
declare `RootStackParamList` once and augment the global
`ReactNavigation.RootParamList` interface in `navigation/types.ts`. From that
point on, `navigation.navigate('BookDetail', { book })` is fully type-checked
everywhere — no per-screen generics required.

## 10. Future Improvements

- **React Query** for fetching, with cache invalidation, background refetch,
  and stale-while-revalidate. The hook abstraction in this repo means the
  swap is local to `useBooks`.
- **Unit tests** with Jest + React Native Testing Library for the service
  layer, store reducers, and screen interactions.
- **Snapshot tests** for the Home and Detail screens.
- **Deep linking** to `BookDetail` via the `key` parameter.
- **Offline-first reading list** using AsyncStorage as a cache + a network
  status banner.
- **Internationalisation** with `react-i18next`. Strings already live in
  `constants/config.ts`, so the migration is mechanical.
- **Skeleton loaders** for the list and detail screens for perceived
  performance.
- **Hermes profiler & Flipper** integration for performance monitoring.

## 11. License

MIT © 2026 — Mini Book Explorer authors.
