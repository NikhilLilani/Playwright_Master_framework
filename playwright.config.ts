import { defineConfig, devices } from '@playwright/test';
import * as dotenv from 'dotenv';

dotenv.config();

/**
 * Playwright Master Framework — multi-tenant configuration.
 *
 * Each `project` corresponds to a separate app/brand. To target one:
 *   npx playwright test --project=appA
 *
 * Rename appA / appB / appC / appD to match your real product names
 * (e.g. webStore, marketplace, partnerPortal, adminPortal).
 */
export default defineConfig({
  testDir: './src/tests',
  testMatch: '**/*.spec.ts',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: [
    ['html', { open: 'never' }],
    ['list'],
    ['junit', { outputFile: 'test-results/junit.xml' }],
  ],
  timeout: 60_000,
  expect: { timeout: 10_000 },
  use: {
    actionTimeout: 15_000,
    navigationTimeout: 30_000,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    viewport: { width: 1440, height: 900 },
    ignoreHTTPSErrors: true,
  },
  projects: [
    {
      name: 'appA',
      testDir: './src/tests/appA',
      use: {
        ...devices['Desktop Chrome'],
        baseURL: process.env.APP_A_BASE_URL ?? 'https://example.com',
      },
    },
    {
      name: 'appB',
      testDir: './src/tests/appB',
      use: {
        ...devices['Desktop Chrome'],
        baseURL: process.env.APP_B_BASE_URL ?? 'https://example.com',
      },
    },
    {
      name: 'appC',
      testDir: './src/tests/appC',
      use: {
        ...devices['Desktop Chrome'],
        baseURL: process.env.APP_C_BASE_URL ?? 'https://example.com',
      },
    },
    {
      name: 'appD',
      testDir: './src/tests/appD',
      use: {
        ...devices['Desktop Chrome'],
        baseURL: process.env.APP_D_BASE_URL ?? 'https://example.com',
      },
    },
  ],
});
