import { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { useTheme } from '@/theme';
import type { Theme } from '@/theme';

export type SubjectChipsProps = {
  subjects: readonly string[];
};

const SubjectChips = ({ subjects }: SubjectChipsProps): React.JSX.Element | null => {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  if (subjects.length === 0) {
    return null;
  }

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}>
      {subjects.map(subject => (
        <View key={subject} style={styles.chip}>
          <Text style={styles.text} numberOfLines={1}>
            {subject}
          </Text>
        </View>
      ))}
    </ScrollView>
  );
};

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    row: {
      gap: theme.spacing.sm,
      paddingRight: theme.spacing.lg,
    },
    chip: {
      backgroundColor: theme.colors.primaryMuted,
      borderRadius: theme.radii.pill,
      paddingHorizontal: theme.spacing.md,
      paddingVertical: theme.spacing.xs,
      maxWidth: 220,
    },
    text: {
      ...theme.typography.captionStrong,
      color: theme.colors.primary,
    },
  });

export default SubjectChips;
