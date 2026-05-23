import { Page, Locator, expect } from '@playwright/test';
import { Logger } from '../../utils/Logger';

export class AppBHomePage {
  readonly page: Page;
  readonly userMenu: Locator;
  readonly searchInput: Locator;
  readonly cartIcon: Locator;
  readonly featuredProducts: Locator;
  readonly logoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.userMenu = page.getByRole('button', { name: /account|user menu/i });
    this.searchInput = page.getByRole('searchbox');
    this.cartIcon = page.getByRole('link', { name: /cart/i });
    this.featuredProducts = page.getByTestId('featured-product');
    this.logoutButton = page.getByRole('menuitem', { name: /log out|sign out/i });
  }

  async open(path = '/'): Promise<void> {
    Logger.step('AppBHomePage.open');
    await this.page.goto(path);
  }

  async search(query: string): Promise<void> {
    Logger.step(`AppBHomePage.search(${query})`);
    await this.searchInput.fill(query);
    await this.searchInput.press('Enter');
  }

  async logout(): Promise<void> {
    await this.userMenu.click();
    await this.logoutButton.click();
  }

  async expectLoaded(): Promise<void> {
    await expect(this.userMenu).toBeVisible();
  }
}
