import { Page, Locator, expect } from '@playwright/test';
import { Logger } from '../../utils/Logger';

export class AppCCheckoutPage {
  readonly page: Page;
  readonly addressLine1: Locator;
  readonly city: Locator;
  readonly zip: Locator;
  readonly country: Locator;
  readonly paymentCardNumber: Locator;
  readonly paymentExpiry: Locator;
  readonly paymentCvc: Locator;
  readonly placeOrderButton: Locator;
  readonly orderConfirmation: Locator;
  readonly orderNumber: Locator;

  constructor(page: Page) {
    this.page = page;
    this.addressLine1 = page.getByLabel(/address line 1|street/i);
    this.city = page.getByLabel(/city/i);
    this.zip = page.getByLabel(/zip|postal/i);
    this.country = page.getByLabel(/country/i);
    this.paymentCardNumber = page.getByLabel(/card number/i);
    this.paymentExpiry = page.getByLabel(/expiry|expiration/i);
    this.paymentCvc = page.getByLabel(/cvc|cvv|security code/i);
    this.placeOrderButton = page.getByRole('button', { name: /place order|pay/i });
    this.orderConfirmation = page.getByRole('heading', { name: /order confirmed|thank you/i });
    this.orderNumber = page.getByTestId('order-number');
  }

  async open(): Promise<void> {
    Logger.step('AppCCheckoutPage.open');
    await this.page.goto('/checkout');
  }

  async fillShipping(address: { street: string; city: string; zip: string; country: string }): Promise<void> {
    await this.addressLine1.fill(address.street);
    await this.city.fill(address.city);
    await this.zip.fill(address.zip);
    await this.country.fill(address.country);
  }

  async fillPayment(card: { number: string; expiry: string; cvc: string }): Promise<void> {
    await this.paymentCardNumber.fill(card.number);
    await this.paymentExpiry.fill(card.expiry);
    await this.paymentCvc.fill(card.cvc);
  }

  async placeOrder(): Promise<string> {
    Logger.step('AppCCheckoutPage.placeOrder');
    await this.placeOrderButton.click();
    await expect(this.orderConfirmation).toBeVisible({ timeout: 30_000 });
    return (await this.orderNumber.textContent())?.trim() ?? '';
  }
}
