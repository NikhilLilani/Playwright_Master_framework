import { test, expect } from '../../fixtures';
import { AppCProductModule } from '../../modules/appc/AppCProductModule';
import products from '../../testdata/products.json';

test.describe('AppC — Product', () => {
  test('TC-101 add featured product to cart', async ({ loggedInPage }) => {
    const featured = products.featured[0];
    const flow = new AppCProductModule(loggedInPage);
    await flow.addToCart(featured.sku, 2);
    await expect(loggedInPage.getByText(/added to cart/i)).toBeVisible();
  });
});
