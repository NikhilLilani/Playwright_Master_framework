import { Page } from '@playwright/test';
import { AppBHomePage } from '../../pages/appb/AppBHomePage';
import { AppBProductPage } from '../../pages/appb/AppBProductPage';

export class AppBProductModule {
  private readonly homePage: AppBHomePage;
  private readonly productPage: AppBProductPage;

  constructor(private readonly page: Page) {
    this.homePage = new AppBHomePage(page);
    this.productPage = new AppBProductPage(page);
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
