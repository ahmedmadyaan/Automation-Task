import { test, expect } from '@playwright/test';
import { login } from '../utils/login.helper';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test('Checkout and complete order', async ({ page }) => {
  await login(page);

  const products = new ProductsPage(page);
  const cart = new CartPage(page);
  const checkout = new CheckoutPage(page);

  await products.addFirstProductToCart();
  await products.openCart();
  await cart.goToCheckout();

  await checkout.enterUserInfo('Ahmed', 'Madian', '12345');
  await checkout.finishOrder();

  await expect(await checkout.getSuccessMessage()).toBe('Thank you for your order!');
});
