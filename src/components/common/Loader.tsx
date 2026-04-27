import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { useTheme } from '@/theme';

import type { StyleProp, ViewStyle } from 'react-native';

export type LoaderProps = {
  size?: 'small' | 'large';
  fullscreen?: boolean;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
};

const Loader = ({
  size = 'large',
  fullscreen = false,
  style,
  accessibilityLabel = 'Loading',
}: LoaderProps): React.JSX.Element => {
  const theme = useTheme();
  return (
    <View
      accessibilityRole="progressbar"
      accessibilityLabel={accessibilityLabel}
      style={[fullscreen ? styles.fullscreen : styles.inline, style]}>
      <ActivityIndicator size={size} color={theme.colors.primary} />
    </View>
  );
};

const styles = StyleSheet.create({
  fullscreen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  inline: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
  },
});

export default Loader;
