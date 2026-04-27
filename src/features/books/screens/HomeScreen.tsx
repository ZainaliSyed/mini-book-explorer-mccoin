import { useCallback, useMemo } from 'react';
import { FlatList, RefreshControl, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BookCard } from '@/components/books';
import { EmptyState, ErrorView, Loader, SearchBar } from '@/components/common';
import { PAGINATION, STRINGS } from '@/constants/config';
import { useBookmarks } from '@/features/books/hooks/useBookmarks';
import { useBooks } from '@/features/books/hooks/useBooks';
import type { Book } from '@/features/books/types/book.types';
import type { RootStackScreenProps } from '@/navigation/types';
import { useTheme } from '@/theme';
import type { Theme } from '@/theme';

import type { ListRenderItem } from 'react-native';

type Props = RootStackScreenProps<'Home'>;

const HomeScreen = ({ navigation }: Props): React.JSX.Element => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const {
    books,
    isLoading,
    isLoadingMore,
    isRefreshing,
    error,
    query,
    setQuery,
    refresh,
    loadMore,
    retry,
  } = useBooks();

  const { count: bookmarkCount } = useBookmarks();

  const handleOpenBook = useCallback(
    (book: Book): void => {
      navigation.navigate('BookDetail', { book });
    },
    [navigation],
  );

  const renderItem = useCallback<ListRenderItem<Book>>(
    ({ item }) => <BookCard book={item} onPress={handleOpenBook} />,
    [handleOpenBook],
  );

  const keyExtractor = useCallback((item: Book): string => item.key, []);

  const handleEndReached = useCallback((): void => {
    void loadMore();
  }, [loadMore]);

  const handleRefresh = useCallback((): void => {
    void refresh();
  }, [refresh]);

  const renderListEmpty = (): React.JSX.Element => {
    if (isLoading) {
      return <Loader fullscreen />;
    }
    if (error) {
      return <ErrorView message={error} onRetry={retry} />;
    }
    return <EmptyState title={STRINGS.EMPTY_TITLE} subtitle={STRINGS.EMPTY_SUBTITLE} />;
  };

  const renderListFooter = (): React.JSX.Element | null => {
    if (!isLoadingMore) {
      return null;
    }
    return <Loader />;
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <Text style={styles.title}>{STRINGS.APP_TITLE}</Text>
          <View
            accessibilityRole="text"
            accessibilityLabel={`${bookmarkCount} bookmarks saved`}
            style={styles.badge}>
            <Text style={styles.badgeText}>{bookmarkCount}</Text>
          </View>
        </View>
        <SearchBar value={query} onChangeText={setQuery} placeholder={STRINGS.SEARCH_PLACEHOLDER} />
      </View>

      <FlatList
        data={books}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        contentContainerStyle={[
          styles.listContent,
          books.length === 0 && styles.listContentEmpty,
          { paddingBottom: insets.bottom + theme.spacing.xl },
        ]}
        ListEmptyComponent={renderListEmpty}
        ListFooterComponent={renderListFooter}
        onEndReached={handleEndReached}
        onEndReachedThreshold={PAGINATION.END_REACHED_THRESHOLD}
        initialNumToRender={PAGINATION.INITIAL_NUM_TO_RENDER}
        windowSize={PAGINATION.WINDOW_SIZE}
        removeClippedSubviews
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={handleRefresh}
            tintColor={theme.colors.primary}
            colors={[theme.colors.primary]}
          />
        }
      />
    </View>
  );
};

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    header: {
      paddingHorizontal: theme.spacing.lg,
      paddingTop: theme.spacing.md,
      paddingBottom: theme.spacing.md,
      backgroundColor: theme.colors.background,
      gap: theme.spacing.md,
    },
    titleRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    title: {
      ...theme.typography.display,
      color: theme.colors.textPrimary,
    },
    badge: {
      minWidth: 32,
      paddingHorizontal: theme.spacing.sm,
      paddingVertical: theme.spacing.xs,
      backgroundColor: theme.colors.primaryMuted,
      borderRadius: theme.radii.pill,
      alignItems: 'center',
      justifyContent: 'center',
    },
    badgeText: {
      ...theme.typography.captionStrong,
      color: theme.colors.primary,
    },
    listContent: {
      paddingHorizontal: theme.spacing.lg,
    },
    listContentEmpty: {
      flexGrow: 1,
    },
  });

export default HomeScreen;
