import { test, expect } from '../../fixtures';
import { AppAProductModule } from '../../modules/appa/AppAProductModule';
import { AppACheckoutModule } from '../../modules/appa/AppACheckoutModule';
import products from '../../testdata/products.json';

test.describe('AppA — Checkout @regression', () => {
  test('TC-201 places an order end-to-end', async ({ loggedInPage }) => {
    const productFlow = new AppAProductModule(loggedInPage);
    const checkoutFlow = new AppACheckoutModule(loggedInPage);

    await productFlow.addToCart(products.featured[0].sku, 1);
    const orderNumber = await checkoutFlow.completeWithRandomData();

    expect(orderNumber).toMatch(/^[A-Z0-9-]+$/);
  });
});
