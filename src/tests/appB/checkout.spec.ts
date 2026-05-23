import { test, expect } from '../../fixtures';
import { AppBProductModule } from '../../modules/appb/AppBProductModule';
import { AppBCheckoutModule } from '../../modules/appb/AppBCheckoutModule';
import products from '../../testdata/products.json';

test.describe('AppB — Checkout @regression', () => {
  test('TC-201 places an order end-to-end', async ({ loggedInPage }) => {
    const productFlow = new AppBProductModule(loggedInPage);
    const checkoutFlow = new AppBCheckoutModule(loggedInPage);

    await productFlow.addToCart(products.featured[0].sku, 1);
    const orderNumber = await checkoutFlow.completeWithRandomData();

    expect(orderNumber).toMatch(/^[A-Z0-9-]+$/);
  });
});
