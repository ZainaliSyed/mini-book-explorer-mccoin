import type { Book } from '@/features/books/types/book.types';

import type { NativeStackScreenProps } from '@react-navigation/native-stack';

/**
 * Param list for the root native-stack navigator.
 *
 * The global `ReactNavigation.RootParamList` augmentation below is what gives
 * us strongly-typed `useNavigation()` and `useRoute()` calls anywhere in the
 * tree without manually passing generics every time.
 */
export type RootStackParamList = {
  Home: undefined;
  BookDetail: { book: Book };
};

export type RootStackScreenProps<RouteName extends keyof RootStackParamList> =
  NativeStackScreenProps<RootStackParamList, RouteName>;

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
