/**
 * Auth fixture — provides a logged-in page and an auth token.
 * Uses the API to log in (faster than going through UI for every test).
 */
import { test as base, expect } from '@playwright/test';
import { AuthApi } from '../api/AuthApi';
import { config, type AppKey } from '../config';
import { Logger } from '../utils/Logger';

type AuthFixtures = {
  authToken: string;
  loggedInPage: import('@playwright/test').Page;
};

/**
 * Resolve which app the current Playwright project belongs to so we can
 * pick its API URL.
 */
function projectToAppKey(projectName: string | undefined): AppKey {
  const key = (projectName ?? 'appA') as AppKey;
  if (key in config.apps) return key;
  return 'appA';
}

export const test = base.extend<AuthFixtures>({
  // eslint-disable-next-line no-empty-pattern
  authToken: async ({}, use, testInfo) => {
    const appKey = projectToAppKey(testInfo.project.name);
    const app = config.apps[appKey];
    const auth = new AuthApi(app.apiURL);
    await auth.init();
    try {
      const { token } = await auth.login({
        email: config.users.standard.email,
        password: config.users.standard.password,
      });
      Logger.info(`Logged in via API (project=${appKey})`);
      await use(token);
    } finally {
      await auth.dispose();
    }
  },

  loggedInPage: async ({ page, authToken, baseURL }, use) => {
    // Inject the token as a localStorage / cookie value. Adjust to your app.
    await page.context().addCookies([
      {
        name: 'auth_token',
        value: authToken,
        url: baseURL ?? 'https://example.com',
      },
    ]);
    await page.goto(baseURL ?? '/');
    await use(page);
  },
});

export { expect };
