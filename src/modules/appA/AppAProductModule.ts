import { Page } from '@playwright/test';
import { AppAHomePage } from '../../pages/appa/AppAHomePage';
import { AppAProductPage } from '../../pages/appa/AppAProductPage';

export class AppAProductModule {
  private readonly homePage: AppAHomePage;
  private readonly productPage: AppAProductPage;

  constructor(private readonly page: Page) {
    this.homePage = new AppAHomePage(page);
    this.productPage = new AppAProductPage(page);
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
