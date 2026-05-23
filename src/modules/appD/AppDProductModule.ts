import { Page } from '@playwright/test';
import { AppDHomePage } from '../../pages/appd/AppDHomePage';
import { AppDProductPage } from '../../pages/appd/AppDProductPage';

export class AppDProductModule {
  private readonly homePage: AppDHomePage;
  private readonly productPage: AppDProductPage;

  constructor(private readonly page: Page) {
    this.homePage = new AppDHomePage(page);
    this.productPage = new AppDProductPage(page);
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
