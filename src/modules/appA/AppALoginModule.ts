import { Page } from '@playwright/test';
import { AppALoginPage } from '../../pages/appa/AppALoginPage';
import { AppAHomePage } from '../../pages/appa/AppAHomePage';

/**
 * Business flow: log in via the UI on AppA.
 * Wraps the underlying pages so tests stay short and readable.
 */
export class AppALoginModule {
  private readonly loginPage: AppALoginPage;
  private readonly homePage: AppAHomePage;

  constructor(private readonly page: Page) {
    this.loginPage = new AppALoginPage(page);
    this.homePage = new AppAHomePage(page);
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
