import { test, expect } from '../../fixtures';
import { AppAProductModule } from '../../modules/appa/AppAProductModule';
import products from '../../testdata/products.json';

test.describe('AppA — Product', () => {
  test('TC-101 add featured product to cart', async ({ loggedInPage }) => {
    const featured = products.featured[0];
    const flow = new AppAProductModule(loggedInPage);
    await flow.addToCart(featured.sku, 2);
    await expect(loggedInPage.getByText(/added to cart/i)).toBeVisible();
  });
});
