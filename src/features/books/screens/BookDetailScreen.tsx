import { useCallback, useLayoutEffect, useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import { BookCover, BookmarkButton, DetailSection, SubjectChips } from '@/components/books';
import { Button } from '@/components/common';
import { STRINGS } from '@/constants/config';
import { useIsBookmarked } from '@/features/books/hooks/useBookmarks';
import { useBookmarksStore } from '@/features/books/store/bookmarksStore';
import type { RootStackScreenProps } from '@/navigation/types';
import { useTheme } from '@/theme';
import type { Theme } from '@/theme';

type Props = RootStackScreenProps<'BookDetail'>;

const COVER_WIDTH = 160;
const COVER_HEIGHT = 230;
const MAX_SUBJECT_CHIPS = 10;
const MAX_PUBLISHERS_INLINE = 5;

const formatAuthors = (authors?: string[]): string => {
  if (!authors || authors.length === 0) {
    return STRINGS.AUTHOR_UNKNOWN;
  }
  return authors.join(', ');
};

const BookDetailScreen = ({ navigation, route }: Props): React.JSX.Element => {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const { book } = route.params;

  const isBookmarked = useIsBookmarked(book.key);
  const toggleBookmark = useBookmarksStore(s => s.toggleBookmark);

  const renderHeaderRight = useCallback(() => <BookmarkButton book={book} />, [book]);

  useLayoutEffect(() => {
    navigation.setOptions({
      title: book.title,
      headerRight: renderHeaderRight,
    });
  }, [navigation, book.title, renderHeaderRight]);

  const subjects = (book.subjects ?? []).slice(0, MAX_SUBJECT_CHIPS);
  const handleToggle = (): void => toggleBookmark(book);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}>
      <View style={styles.coverWrap}>
        <BookCover
          coverId={book.coverId}
          width={COVER_WIDTH}
          height={COVER_HEIGHT}
          size="L"
          style={styles.coverShadow}
        />
      </View>

      <Text style={styles.title}>{book.title}</Text>
      <Text style={styles.author}>
        {STRINGS.AUTHORED_BY} {formatAuthors(book.authorNames)}
      </Text>

      <View style={styles.metaRow}>
        <View style={styles.metaItem}>
          <Icon name="calendar-blank-outline" size={16} color={theme.colors.textMuted} />
          <Text style={styles.metaText}>
            {book.firstPublishYear ? String(book.firstPublishYear) : STRINGS.YEAR_UNKNOWN}
          </Text>
        </View>
        {book.editionCount && book.editionCount > 0 ? (
          <View style={styles.metaItem}>
            <Icon name="book-multiple-outline" size={16} color={theme.colors.textMuted} />
            <Text style={styles.metaText}>{book.editionCount} editions</Text>
          </View>
        ) : null}
      </View>

      <Button
        label={isBookmarked ? STRINGS.BOOKMARKED : STRINGS.NOT_BOOKMARKED}
        onPress={handleToggle}
        variant={isBookmarked ? 'secondary' : 'primary'}
        leadingIcon={
          <Icon
            name={isBookmarked ? 'bookmark-check' : 'bookmark-outline'}
            size={18}
            color={isBookmarked ? theme.colors.textPrimary : theme.colors.textInverse}
          />
        }
        fullWidth
        style={styles.bookmarkButton}
      />

      {subjects.length > 0 ? (
        <DetailSection title={STRINGS.SECTION_SUBJECTS}>
          <SubjectChips subjects={subjects} />
        </DetailSection>
      ) : null}

      {book.languages && book.languages.length > 0 ? (
        <DetailSection title={STRINGS.SECTION_LANGUAGES} body={book.languages.join(', ')} />
      ) : null}

      {book.publishers && book.publishers.length > 0 ? (
        <DetailSection
          title={STRINGS.SECTION_PUBLISHERS}
          body={book.publishers.slice(0, MAX_PUBLISHERS_INLINE).join(', ')}
          numberOfLines={3}
        />
      ) : null}

      <DetailSection title={STRINGS.SECTION_KEY}>
        <Text style={styles.keyText}>{book.key}</Text>
      </DetailSection>
    </ScrollView>
  );
};

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    content: {
      paddingHorizontal: theme.spacing.lg,
      paddingTop: theme.spacing.lg,
      paddingBottom: theme.spacing.xxl,
    },
    coverWrap: {
      alignItems: 'center',
      marginBottom: theme.spacing.lg,
    },
    coverShadow: {
      shadowColor: theme.colors.shadow,
      shadowOpacity: 1,
      shadowRadius: 16,
      shadowOffset: { width: 0, height: 8 },
      elevation: 6,
    },
    title: {
      ...theme.typography.h1,
      color: theme.colors.textPrimary,
      textAlign: 'center',
      marginBottom: theme.spacing.xs,
    },
    author: {
      ...theme.typography.body,
      color: theme.colors.textSecondary,
      textAlign: 'center',
      marginBottom: theme.spacing.md,
    },
    metaRow: {
      flexDirection: 'row',
      justifyContent: 'center',
      flexWrap: 'wrap',
      gap: theme.spacing.lg,
      marginBottom: theme.spacing.lg,
    },
    metaItem: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.xs,
    },
    metaText: {
      ...theme.typography.caption,
      color: theme.colors.textMuted,
    },
    bookmarkButton: {
      marginBottom: theme.spacing.xl,
    },
    keyText: {
      ...theme.typography.mono,
      color: theme.colors.textMuted,
      fontFamily: 'Menlo',
    },
  });

export default BookDetailScreen;
