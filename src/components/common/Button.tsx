import { useMemo } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

import { useTheme } from '@/theme';
import type { Theme } from '@/theme';

import type { ReactNode } from 'react';
import type { PressableProps, StyleProp, ViewStyle } from 'react-native';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

export type ButtonProps = Omit<PressableProps, 'children' | 'style'> & {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  disabled?: boolean;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  fullWidth?: boolean;
  style?: StyleProp<ViewStyle>;
};

const Button = ({
  label,
  onPress,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled = false,
  leadingIcon,
  trailingIcon,
  fullWidth = false,
  style,
  accessibilityLabel,
  accessibilityHint,
  ...rest
}: ButtonProps): React.JSX.Element => {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme, variant, size), [theme, variant, size]);
  const isDisabled = disabled || isLoading;

  return (
    <Pressable
      {...rest}
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: isLoading }}
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityHint={accessibilityHint}
      onPress={onPress}
      disabled={isDisabled}
      style={({ pressed }) => [
        styles.container,
        fullWidth && styles.fullWidth,
        pressed && !isDisabled && styles.pressed,
        isDisabled && styles.disabled,
        style,
      ]}>
      {isLoading ? (
        <ActivityIndicator size="small" color={styles.label.color} />
      ) : (
        <View style={styles.row}>
          {leadingIcon ? <View style={styles.icon}>{leadingIcon}</View> : null}
          <Text style={styles.label} numberOfLines={1}>
            {label}
          </Text>
          {trailingIcon ? <View style={styles.icon}>{trailingIcon}</View> : null}
        </View>
      )}
    </Pressable>
  );
};

const createStyles = (theme: Theme, variant: ButtonVariant, size: ButtonSize) => {
  const paddingVertical =
    size === 'lg' ? theme.spacing.lg : size === 'sm' ? theme.spacing.sm : theme.spacing.md;
  const paddingHorizontal =
    size === 'lg' ? theme.spacing.xl : size === 'sm' ? theme.spacing.md : theme.spacing.lg;
  const fontVariant =
    size === 'lg'
      ? theme.typography.h2
      : size === 'sm'
      ? theme.typography.captionStrong
      : theme.typography.bodyStrong;

  const palette = (() => {
    switch (variant) {
      case 'secondary':
        return {
          background: theme.colors.surfaceMuted,
          color: theme.colors.textPrimary,
          border: theme.colors.border,
        };
      case 'ghost':
        return {
          background: 'transparent',
          color: theme.colors.primary,
          border: 'transparent',
        };
      case 'primary':
      default:
        return {
          background: theme.colors.primary,
          color: theme.colors.textInverse,
          border: theme.colors.primary,
        };
    }
  })();

  return StyleSheet.create({
    container: {
      paddingVertical,
      paddingHorizontal,
      borderRadius: theme.radii.lg,
      backgroundColor: palette.background,
      borderWidth: 1,
      borderColor: palette.border,
      alignItems: 'center',
      justifyContent: 'center',
    },
    fullWidth: {
      alignSelf: 'stretch',
    },
    pressed: {
      opacity: 0.85,
    },
    disabled: {
      opacity: 0.5,
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.sm,
    },
    icon: {
      alignItems: 'center',
      justifyContent: 'center',
    },
    label: {
      ...fontVariant,
      color: palette.color,
      textAlign: 'center',
    },
  });
};

export default Button;
