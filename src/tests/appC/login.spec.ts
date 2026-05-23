import { test, expect } from '../../fixtures';
import { AppCLoginModule } from '../../modules/appc/AppCLoginModule';
import users from '../../testdata/users.json';

test.describe('AppC — Login @smoke', () => {
  test('TC-001 logs in with valid credentials', async ({ page }) => {
    const login = new AppCLoginModule(page);
    await login.loginAs(users.standard.email, users.standard.password);
    await expect(page).toHaveURL(/dashboard|account|home/);
  });

  test('TC-002 rejects invalid credentials @regression', async ({ page }) => {
    const login = new AppCLoginModule(page);
    await login.loginWithInvalid(users.invalid.email, users.invalid.password);
  });
});
