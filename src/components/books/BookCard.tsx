import { memo, useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { STRINGS } from '@/constants/config';
import type { Book } from '@/features/books/types/book.types';
import { useTheme } from '@/theme';
import type { Theme } from '@/theme';

import BookCover from './BookCover';
import BookmarkButton from './BookmarkButton';

export type BookCardProps = {
  book: Book;
  onPress: (book: Book) => void;
};

const COVER_WIDTH = 72;
const COVER_HEIGHT = 100;
const MAX_AUTHORS_INLINE = 2;

/**
 * Returns "Author A, Author B +N more" or a sentinel when authors are missing.
 */
const formatAuthors = (authors?: string[]): string => {
  if (!authors || authors.length === 0) {
    return STRINGS.AUTHOR_UNKNOWN;
  }
  const visible = authors.slice(0, MAX_AUTHORS_INLINE).join(', ');
  if (authors.length <= MAX_AUTHORS_INLINE) {
    return visible;
  }
  return `${visible}${STRINGS.AUTHORS_AND_MORE(authors.length - MAX_AUTHORS_INLINE)}`;
};

const BookCardComponent = ({ book, onPress }: BookCardProps): React.JSX.Element => {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const authorsLine = formatAuthors(book.authorNames);
  const yearLine = book.firstPublishYear ? String(book.firstPublishYear) : STRINGS.YEAR_UNKNOWN;

  const handlePress = (): void => {
    onPress(book);
  };

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${book.title}, ${authorsLine}`}
      accessibilityHint="Opens book details"
      onPress={handlePress}
      style={({ pressed }) => [styles.container, pressed && styles.pressed]}>
      <BookCover coverId={book.coverId} width={COVER_WIDTH} height={COVER_HEIGHT} size="M" />
      <View style={styles.content}>
        <Text numberOfLines={2} style={styles.title}>
          {book.title}
        </Text>
        <Text numberOfLines={1} style={styles.authors}>
          {authorsLine}
        </Text>
        <View style={styles.meta}>
          <Text style={styles.year}>{yearLine}</Text>
          {book.editionCount && book.editionCount > 1 ? (
            <Text style={styles.editions}>· {book.editionCount} editions</Text>
          ) : null}
        </View>
      </View>
      <BookmarkButton book={book} />
    </Pressable>
  );
};

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      backgroundColor: theme.colors.surface,
      borderRadius: theme.radii.lg,
      padding: theme.spacing.md,
      marginBottom: theme.spacing.md,
      borderWidth: 1,
      borderColor: theme.colors.border,
      shadowColor: theme.colors.shadow,
      shadowOpacity: 1,
      shadowRadius: 6,
      shadowOffset: { width: 0, height: 2 },
      elevation: 1,
      gap: theme.spacing.md,
    },
    pressed: {
      opacity: 0.92,
      transform: [{ scale: 0.997 }],
    },
    content: {
      flex: 1,
      paddingRight: theme.spacing.sm,
    },
    title: {
      ...theme.typography.bodyStrong,
      color: theme.colors.textPrimary,
      marginBottom: theme.spacing.xs,
    },
    authors: {
      ...theme.typography.caption,
      color: theme.colors.textSecondary,
      marginBottom: theme.spacing.sm,
    },
    meta: {
      flexDirection: 'row',
      alignItems: 'center',
      flexWrap: 'wrap',
    },
    year: {
      ...theme.typography.captionStrong,
      color: theme.colors.textMuted,
    },
    editions: {
      ...theme.typography.caption,
      color: theme.colors.textMuted,
      marginLeft: theme.spacing.xs,
    },
  });

const BookCard = memo(BookCardComponent, (prev, next) => {
  return prev.book.key === next.book.key && prev.onPress === next.onPress;
});

export default BookCard;
