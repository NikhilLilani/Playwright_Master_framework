import { Page } from '@playwright/test';
import { AppBCheckoutPage } from '../../pages/appb/AppBCheckoutPage';
import { DataGenerator } from '../../utils/DataGenerator';

export class AppBCheckoutModule {
  private readonly checkout: AppBCheckoutPage;

  constructor(private readonly page: Page) {
    this.checkout = new AppBCheckoutPage(page);
  }

  async completeWithRandomData(): Promise<string> {
    await this.checkout.open();
    const addr = DataGenerator.address();
    await this.checkout.fillShipping({
      street: addr.street,
      city: addr.city,
      zip: addr.zip,
      country: addr.country,
    });
    await this.checkout.fillPayment({
      number: '4242424242424242',
      expiry: '12/30',
      cvc: '123',
    });
    return this.checkout.placeOrder();
  }
}
