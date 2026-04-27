import axios from 'axios';

import { API_CONFIG } from '@/constants/config';
import { normalizeError } from '@/utils/errors';
import { logger } from '@/utils/logger';

import type { AxiosInstance, InternalAxiosRequestConfig } from 'axios';

/**
 * Single configured axios instance used by the entire app.
 *
 * Keeping construction here (and exporting the instance) means feature
 * services don't reach for `axios` directly, which makes interceptors,
 * tracing, and auth a one-line change in the future.
 */
const buildClient = (): AxiosInstance => {
  const instance = axios.create({
    baseURL: API_CONFIG.BASE_URL,
    timeout: API_CONFIG.TIMEOUT_MS,
    headers: {
      Accept: 'application/json',
    },
  });

  instance.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
      logger.debug('http', `→ ${config.method?.toUpperCase() ?? 'GET'} ${config.url ?? ''}`, {
        params: config.params,
      });
      return config;
    },
    error => Promise.reject(normalizeError(error)),
  );

  instance.interceptors.response.use(
    response => {
      logger.debug(
        'http',
        `← ${response.status} ${response.config.method?.toUpperCase() ?? 'GET'} ${
          response.config.url ?? ''
        }`,
      );
      return response;
    },
    error => Promise.reject(normalizeError(error)),
  );

  return instance;
};

export const apiClient: AxiosInstance = buildClient();
