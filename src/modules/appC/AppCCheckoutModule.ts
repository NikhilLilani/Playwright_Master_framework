import { Page } from '@playwright/test';
import { AppCCheckoutPage } from '../../pages/appc/AppCCheckoutPage';
import { DataGenerator } from '../../utils/DataGenerator';

export class AppCCheckoutModule {
  private readonly checkout: AppCCheckoutPage;

  constructor(private readonly page: Page) {
    this.checkout = new AppCCheckoutPage(page);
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
