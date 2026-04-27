import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import { STRINGS } from '@/constants/config';
import { useTheme } from '@/theme';
import type { Theme } from '@/theme';

import Button from './Button';

export type ErrorViewProps = {
  title?: string;
  message: string;
  onRetry?: () => void;
  retryLabel?: string;
};

const ErrorView = ({
  title = STRINGS.ERROR_TITLE,
  message,
  onRetry,
  retryLabel = STRINGS.ERROR_RETRY,
}: ErrorViewProps): React.JSX.Element => {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <View style={styles.container}>
      <View style={styles.iconWrap}>
        <Icon name="alert-circle-outline" size={40} color={theme.colors.danger} />
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
      {onRetry ? (
        <Button label={retryLabel} onPress={onRetry} variant="secondary" style={styles.button} />
      ) : null}
    </View>
  );
};

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: theme.spacing.xl,
      paddingVertical: theme.spacing.xxl,
    },
    iconWrap: {
      width: 80,
      height: 80,
      borderRadius: 40,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: theme.colors.surfaceMuted,
      marginBottom: theme.spacing.lg,
    },
    title: {
      ...theme.typography.h2,
      color: theme.colors.textPrimary,
      textAlign: 'center',
      marginBottom: theme.spacing.sm,
    },
    message: {
      ...theme.typography.body,
      color: theme.colors.textSecondary,
      textAlign: 'center',
      marginBottom: theme.spacing.lg,
    },
    button: {
      marginTop: theme.spacing.sm,
    },
  });

export default ErrorView;
