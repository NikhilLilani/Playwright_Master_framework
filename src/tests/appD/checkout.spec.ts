import { test, expect } from '../../fixtures';
import { AppDProductModule } from '../../modules/appd/AppDProductModule';
import { AppDCheckoutModule } from '../../modules/appd/AppDCheckoutModule';
import products from '../../testdata/products.json';

test.describe('AppD — Checkout @regression', () => {
  test('TC-201 places an order end-to-end', async ({ loggedInPage }) => {
    const productFlow = new AppDProductModule(loggedInPage);
    const checkoutFlow = new AppDCheckoutModule(loggedInPage);

    await productFlow.addToCart(products.featured[0].sku, 1);
    const orderNumber = await checkoutFlow.completeWithRandomData();

    expect(orderNumber).toMatch(/^[A-Z0-9-]+$/);
  });
});
