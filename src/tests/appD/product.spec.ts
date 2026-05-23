import { test, expect } from '../../fixtures';
import { AppDProductModule } from '../../modules/appd/AppDProductModule';
import products from '../../testdata/products.json';

test.describe('AppD — Product', () => {
  test('TC-101 add featured product to cart', async ({ loggedInPage }) => {
    const featured = products.featured[0];
    const flow = new AppDProductModule(loggedInPage);
    await flow.addToCart(featured.sku, 2);
    await expect(loggedInPage.getByText(/added to cart/i)).toBeVisible();
  });
});
