import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { useTheme } from '@/theme';
import type { Theme } from '@/theme';

import type { ReactNode } from 'react';

export type DetailSectionProps = {
  title: string;
  body?: string;
  numberOfLines?: number;
  children?: ReactNode;
};

/**
 * Standard "title + body / children" block used across the detail screen.
 */
const DetailSection = ({
  title,
  body,
  numberOfLines,
  children,
}: DetailSectionProps): React.JSX.Element => {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <View style={styles.section}>
      <Text style={styles.title}>{title}</Text>
      {body ? (
        <Text style={styles.body} numberOfLines={numberOfLines}>
          {body}
        </Text>
      ) : null}
      {children}
    </View>
  );
};

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    section: {
      marginBottom: theme.spacing.lg,
    },
    title: {
      ...theme.typography.h2,
      color: theme.colors.textPrimary,
      marginBottom: theme.spacing.sm,
    },
    body: {
      ...theme.typography.body,
      color: theme.colors.textSecondary,
    },
  });

export default DetailSection;
