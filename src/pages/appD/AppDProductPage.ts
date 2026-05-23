import { Page, Locator, expect } from '@playwright/test';
import { Logger } from '../../utils/Logger';

export class AppDProductPage {
  readonly page: Page;
  readonly title: Locator;
  readonly price: Locator;
  readonly quantityInput: Locator;
  readonly addToCartButton: Locator;
  readonly description: Locator;
  readonly outOfStockBadge: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.getByTestId('product-title');
    this.price = page.getByTestId('product-price');
    this.quantityInput = page.getByLabel(/quantity/i);
    this.addToCartButton = page.getByRole('button', { name: /add to cart/i });
    this.description = page.getByTestId('product-description');
    this.outOfStockBadge = page.getByText(/out of stock/i);
  }

  async open(slug: string): Promise<void> {
    Logger.step(`AppDProductPage.open(${slug})`);
    await this.page.goto(`/products/${slug}`);
    await expect(this.title).toBeVisible();
  }

  async setQuantity(qty: number): Promise<void> {
    await this.quantityInput.fill(String(qty));
  }

  async addToCart(): Promise<void> {
    Logger.step('AppDProductPage.addToCart');
    await this.addToCartButton.click();
  }

  async expectInStock(): Promise<void> {
    await expect(this.outOfStockBadge).toBeHidden();
    await expect(this.addToCartButton).toBeEnabled();
  }
}
