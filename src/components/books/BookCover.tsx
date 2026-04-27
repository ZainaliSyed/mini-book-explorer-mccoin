import { useMemo, useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import { buildCoverUrl } from '@/features/books/services/booksService';
import { useTheme } from '@/theme';
import type { Theme } from '@/theme';

import type { ImageStyle, StyleProp, ViewStyle } from 'react-native';

export type BookCoverProps = {
  coverId?: number;
  size?: 'S' | 'M' | 'L';
  width: number;
  height: number;
  style?: StyleProp<ViewStyle>;
  imageStyle?: StyleProp<ImageStyle>;
};

/**
 * Renders a book cover image with a graceful placeholder fallback.
 *
 * Open Library covers 404 frequently — particularly for older works — so we
 * defensively switch to the placeholder both when no `coverId` is provided
 * *and* when the network image fails to load.
 */
const BookCover = ({
  coverId,
  size = 'L',
  width,
  height,
  style,
  imageStyle,
}: BookCoverProps): React.JSX.Element => {
  const theme = useTheme();
  const [hasError, setHasError] = useState(false);
  const url = buildCoverUrl(coverId, size);
  const styles = useMemo(() => createStyles(theme), [theme]);

  const dimensionStyle = { width, height };
  const showPlaceholder = !url || hasError;

  return (
    <View style={[styles.container, dimensionStyle, style]} accessibilityRole="image">
      {showPlaceholder ? (
        <View style={[styles.placeholder, dimensionStyle]}>
          <Icon
            name="book-open-page-variant"
            size={Math.min(width, height) / 2.5}
            color={theme.colors.textMuted}
          />
        </View>
      ) : (
        <Image
          source={{ uri: url }}
          onError={() => setHasError(true)}
          accessibilityIgnoresInvertColors
          style={[styles.image, dimensionStyle, imageStyle]}
          resizeMode="cover"
        />
      )}
    </View>
  );
};

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      borderRadius: theme.radii.md,
      overflow: 'hidden',
      backgroundColor: theme.colors.surfaceMuted,
    },
    placeholder: {
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: theme.colors.surfaceMuted,
    },
    image: {
      backgroundColor: theme.colors.surfaceMuted,
    },
  });

export default BookCover;
