import { Page } from '@playwright/test';
import { AppCHomePage } from '../../pages/appc/AppCHomePage';
import { AppCProductPage } from '../../pages/appc/AppCProductPage';

export class AppCProductModule {
  private readonly homePage: AppCHomePage;
  private readonly productPage: AppCProductPage;

  constructor(private readonly page: Page) {
    this.homePage = new AppCHomePage(page);
    this.productPage = new AppCProductPage(page);
  }

  async searchAndOpen(query: string, slug: string): Promise<void> {
    await this.homePage.open();
    await this.homePage.search(query);
    await this.productPage.open(slug);
  }

  async addToCart(slug: string, qty = 1): Promise<void> {
    await this.productPage.open(slug);
    await this.productPage.expectInStock();
    await this.productPage.setQuantity(qty);
    await this.productPage.addToCart();
  }
}
