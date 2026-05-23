import { Page } from '@playwright/test';
import { AppCLoginPage } from '../../pages/appc/AppCLoginPage';
import { AppCHomePage } from '../../pages/appc/AppCHomePage';

/**
 * Business flow: log in via the UI on AppC.
 * Wraps the underlying pages so tests stay short and readable.
 */
export class AppCLoginModule {
  private readonly loginPage: AppCLoginPage;
  private readonly homePage: AppCHomePage;

  constructor(private readonly page: Page) {
    this.loginPage = new AppCLoginPage(page);
    this.homePage = new AppCHomePage(page);
  }

  async loginAs(email: string, password: string): Promise<void> {
    await this.loginPage.open();
    await this.loginPage.login(email, password);
    await this.homePage.expectLoaded();
  }

  async loginWithInvalid(email: string, password: string): Promise<void> {
    await this.loginPage.open();
    await this.loginPage.login(email, password);
    await this.loginPage.expectErrorVisible();
  }
}
