import { useMemo } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import { STRINGS } from '@/constants/config';
import { useBookmarksStore } from '@/features/books/store/bookmarksStore';
import type { Book } from '@/features/books/types/book.types';
import { useTheme } from '@/theme';
import type { Theme } from '@/theme';

import type { StyleProp, ViewStyle } from 'react-native';

export type BookmarkButtonProps = {
  book: Book;
  size?: number;
  style?: StyleProp<ViewStyle>;
};

const BookmarkButton = ({ book, size = 24, style }: BookmarkButtonProps): React.JSX.Element => {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const isBookmarked = useBookmarksStore(s => Boolean(s.bookmarks[book.key]));
  const toggleBookmark = useBookmarksStore(s => s.toggleBookmark);

  const handlePress = (): void => {
    toggleBookmark(book);
  };

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: isBookmarked }}
      accessibilityLabel={isBookmarked ? STRINGS.BOOKMARK_REMOVE : STRINGS.BOOKMARK_ADD}
      onPress={handlePress}
      hitSlop={8}
      style={({ pressed }) => [styles.button, pressed && styles.pressed, style]}>
      <Icon
        name={isBookmarked ? 'bookmark' : 'bookmark-outline'}
        size={size}
        color={isBookmarked ? theme.colors.accent : theme.colors.textMuted}
      />
    </Pressable>
  );
};

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    button: {
      padding: theme.spacing.xs,
      borderRadius: theme.radii.pill,
    },
    pressed: {
      opacity: 0.7,
    },
  });

export default BookmarkButton;
