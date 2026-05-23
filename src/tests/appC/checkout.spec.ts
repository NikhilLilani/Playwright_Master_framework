import { test, expect } from '../../fixtures';
import { AppCProductModule } from '../../modules/appc/AppCProductModule';
import { AppCCheckoutModule } from '../../modules/appc/AppCCheckoutModule';
import products from '../../testdata/products.json';

test.describe('AppC — Checkout @regression', () => {
  test('TC-201 places an order end-to-end', async ({ loggedInPage }) => {
    const productFlow = new AppCProductModule(loggedInPage);
    const checkoutFlow = new AppCCheckoutModule(loggedInPage);

    await productFlow.addToCart(products.featured[0].sku, 1);
    const orderNumber = await checkoutFlow.completeWithRandomData();

    expect(orderNumber).toMatch(/^[A-Z0-9-]+$/);
  });
});
