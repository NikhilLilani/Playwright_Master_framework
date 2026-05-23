import { test, expect } from '../../fixtures';
import { AppALoginModule } from '../../modules/appa/AppALoginModule';
import users from '../../testdata/users.json';

test.describe('AppA — Login @smoke', () => {
  test('TC-001 logs in with valid credentials', async ({ page }) => {
    const login = new AppALoginModule(page);
    await login.loginAs(users.standard.email, users.standard.password);
    await expect(page).toHaveURL(/dashboard|account|home/);
  });

  test('TC-002 rejects invalid credentials @regression', async ({ page }) => {
    const login = new AppALoginModule(page);
    await login.loginWithInvalid(users.invalid.email, users.invalid.password);
  });
});
