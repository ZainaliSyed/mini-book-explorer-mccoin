import AsyncStorage from '@react-native-async-storage/async-storage';
import { createJSONStorage } from 'zustand/middleware';

import { logger } from './logger';

import type { StateStorage } from 'zustand/middleware';

/**
 * Zustand `persist` adapter backed by AsyncStorage.
 *
 * AsyncStorage already returns string|null which is exactly what
 * {@link StateStorage} expects, so the wrapper below is a thin pass-through
 * that adds error logging — silent storage failures are notoriously hard to
 * diagnose otherwise.
 */
const asyncStorageAdapter: StateStorage = {
  getItem: async (name: string) => {
    try {
      return await AsyncStorage.getItem(name);
    } catch (error) {
      logger.error('storage', `Failed to read "${name}"`, error);
      return null;
    }
  },
  setItem: async (name: string, value: string) => {
    try {
      await AsyncStorage.setItem(name, value);
    } catch (error) {
      logger.error('storage', `Failed to write "${name}"`, error);
    }
  },
  removeItem: async (name: string) => {
    try {
      await AsyncStorage.removeItem(name);
    } catch (error) {
      logger.error('storage', `Failed to remove "${name}"`, error);
    }
  },
};

/**
 * Pre-configured JSON storage for Zustand `persist` middleware.
 *
 * Use this directly in `persist({ ..., storage: zustandStorage })`.
 */
export const zustandStorage = createJSONStorage(() => asyncStorageAdapter);
