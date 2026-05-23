import { Page } from '@playwright/test';
import { AppDLoginPage } from '../../pages/appd/AppDLoginPage';
import { AppDHomePage } from '../../pages/appd/AppDHomePage';

/**
 * Business flow: log in via the UI on AppD.
 * Wraps the underlying pages so tests stay short and readable.
 */
export class AppDLoginModule {
  private readonly loginPage: AppDLoginPage;
  private readonly homePage: AppDHomePage;

  constructor(private readonly page: Page) {
    this.loginPage = new AppDLoginPage(page);
    this.homePage = new AppDHomePage(page);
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
