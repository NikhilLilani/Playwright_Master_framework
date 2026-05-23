/**
 * Central configuration.
 *
 * Reads from .env (loaded via dotenv in playwright.config.ts).
 * Add new apps here as you grow.
 */
import * as dotenv from 'dotenv';

dotenv.config();

export type AppKey = 'appA' | 'appB' | 'appC' | 'appD';

export interface AppConfig {
  key: AppKey;
  displayName: string;
  baseURL: string;
  apiURL: string;
}

const env = (key: string, fallback = ''): string => process.env[key] ?? fallback;

export const config = {
  testEnv: env('TEST_ENV', 'staging'),
  logLevel: env('LOG_LEVEL', 'info'),

  users: {
    standard: {
      email: env('TEST_USER_EMAIL', 'test.user@example.com'),
      password: env('TEST_USER_PASSWORD', 'changeme'),
    },
    admin: {
      email: env('ADMIN_USER_EMAIL', 'admin@example.com'),
      password: env('ADMIN_USER_PASSWORD', 'changeme'),
    },
  },

  apps: {
    appA: {
      key: 'appA',
      displayName: 'App A',
      baseURL: env('APP_A_BASE_URL', 'https://example.com'),
      apiURL: env('APP_A_API_URL', 'https://example.com/api'),
    },
    appB: {
      key: 'appB',
      displayName: 'App B',
      baseURL: env('APP_B_BASE_URL', 'https://example.com'),
      apiURL: env('APP_B_API_URL', 'https://example.com/api'),
    },
    appC: {
      key: 'appC',
      displayName: 'App C',
      baseURL: env('APP_C_BASE_URL', 'https://example.com'),
      apiURL: env('APP_C_API_URL', 'https://example.com/api'),
    },
    appD: {
      key: 'appD',
      displayName: 'App D',
      baseURL: env('APP_D_BASE_URL', 'https://example.com'),
      apiURL: env('APP_D_API_URL', 'https://example.com/api'),
    },
  } satisfies Record<AppKey, AppConfig>,
} as const;

export const getApp = (key: AppKey): AppConfig => config.apps[key];
