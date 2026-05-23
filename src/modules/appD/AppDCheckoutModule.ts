import { Page } from '@playwright/test';
import { AppDCheckoutPage } from '../../pages/appd/AppDCheckoutPage';
import { DataGenerator } from '../../utils/DataGenerator';

export class AppDCheckoutModule {
  private readonly checkout: AppDCheckoutPage;

  constructor(private readonly page: Page) {
    this.checkout = new AppDCheckoutPage(page);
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
