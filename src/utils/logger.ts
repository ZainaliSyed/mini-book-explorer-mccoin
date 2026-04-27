/* eslint-disable no-console */

/**
 * Lightweight logger that wraps `console` in `__DEV__` and is a no-op in
 * production builds. Using this instead of raw `console.log` keeps shipped
 * binaries quiet and gives us a single place to plug in a remote sink later
 * (e.g. Sentry, Datadog) without touching call sites.
 */

type LogArgs = readonly unknown[];

const isDev = typeof __DEV__ !== 'undefined' && __DEV__;

const formatScope = (scope?: string): string => (scope ? `[${scope}]` : '');

export const logger = {
  debug: (scope: string, ...args: LogArgs): void => {
    if (!isDev) {
      return;
    }
    console.log(formatScope(scope), ...args);
  },
  info: (scope: string, ...args: LogArgs): void => {
    if (!isDev) {
      return;
    }
    console.info(formatScope(scope), ...args);
  },
  warn: (scope: string, ...args: LogArgs): void => {
    console.warn(formatScope(scope), ...args);
  },
  error: (scope: string, ...args: LogArgs): void => {
    console.error(formatScope(scope), ...args);
  },
} as const;

export type Logger = typeof logger;
