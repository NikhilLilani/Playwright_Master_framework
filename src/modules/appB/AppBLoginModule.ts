import { Page } from '@playwright/test';
import { AppBLoginPage } from '../../pages/appb/AppBLoginPage';
import { AppBHomePage } from '../../pages/appb/AppBHomePage';

/**
 * Business flow: log in via the UI on AppB.
 * Wraps the underlying pages so tests stay short and readable.
 */
export class AppBLoginModule {
  private readonly loginPage: AppBLoginPage;
  private readonly homePage: AppBHomePage;

  constructor(private readonly page: Page) {
    this.loginPage = new AppBLoginPage(page);
    this.homePage = new AppBHomePage(page);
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
