import { useMemo } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import { useTheme } from '@/theme';
import type { Theme } from '@/theme';

import type { TextInputProps } from 'react-native';

export type SearchBarProps = Omit<TextInputProps, 'value' | 'onChangeText' | 'style'> & {
  value: string;
  onChangeText: (next: string) => void;
  onClear?: () => void;
};

const SearchBar = ({
  value,
  onChangeText,
  onClear,
  placeholder,
  ...rest
}: SearchBarProps): React.JSX.Element => {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const handleClear = (): void => {
    if (onClear) {
      onClear();
      return;
    }
    onChangeText('');
  };

  return (
    <View style={styles.container} accessibilityRole="search">
      <Icon name="magnify" size={20} color={theme.colors.textMuted} style={styles.leadingIcon} />
      <TextInput
        {...rest}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={theme.colors.textMuted}
        style={styles.input}
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="search"
        accessibilityLabel={placeholder}
      />
      {value.length > 0 ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Clear search"
          onPress={handleClear}
          hitSlop={8}
          style={({ pressed }) => [styles.clear, pressed && styles.pressed]}>
          <Icon name="close-circle" size={18} color={theme.colors.textMuted} />
        </Pressable>
      ) : null}
    </View>
  );
};

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: theme.colors.surface,
      borderRadius: theme.radii.lg,
      borderWidth: 1,
      borderColor: theme.colors.border,
      paddingHorizontal: theme.spacing.md,
      paddingVertical: theme.spacing.sm,
    },
    leadingIcon: {
      marginRight: theme.spacing.sm,
    },
    input: {
      flex: 1,
      ...theme.typography.body,
      color: theme.colors.textPrimary,
      padding: 0,
    },
    clear: {
      paddingLeft: theme.spacing.sm,
    },
    pressed: {
      opacity: 0.6,
    },
  });

export default SearchBar;
