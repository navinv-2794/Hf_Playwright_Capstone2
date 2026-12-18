import { expect, test } from './fixtures';
import { readFileSync } from 'node:fs';
import path from 'node:path';

import { type BillingAddress, type CreditCard } from './pages/checkout-page';

interface Credentials {
  email: string;
  password: string;
}

interface ProductFixture {
  name: string;
  billingAddress: BillingAddress;
  creditCard: CreditCard;
}

const users = JSON.parse(
  readFileSync(path.resolve(__dirname, '../users.json'), 'utf8'),
) as { validUser: Credentials };
const product = JSON.parse(
  readFileSync(path.resolve(__dirname, '../product.json'), 'utf8'),
) as { pliers: ProductFixture };

test('logs in and books one configured product', async ({ loginPage, homePage, productDetailPage, cartPage, checkoutPage, browserName }) => {
  test.skip(browserName !== 'chromium', 'Avoid placing duplicate orders across browser projects.');

  // Log in
  await loginPage.goto();
  await loginPage.login(users.validUser.email, users.validUser.password);
  await expect(loginPage.navMenu).toBeVisible();

  // Search and open product
  await homePage.goto();
  await homePage.search(product.pliers.name);
  const productResult = homePage.productResult(product.pliers.name);
  await expect(productResult).toHaveCount(1);
  await productResult.click();
  await expect(productDetailPage.heading(product.pliers.name)).toBeVisible();

  // Add to cart
  await productDetailPage.addToCart();
  await expect(productDetailPage.cartQuantityBadge).toHaveText('1');

  // Review cart
  await productDetailPage.goToCart();
  await expect(cartPage.productItem(product.pliers.name)).toBeVisible();
  await cartPage.proceedToCheckout();

  // Checkout: sign-in step (already logged in, skip through)
  await checkoutPage.skipSignInStep();

  // Checkout: billing address
  await expect(checkoutPage.billingAddressHeading).toBeVisible();
  await checkoutPage.fillBillingAddress(product.pliers.billingAddress);

  // Checkout: payment
  await expect(checkoutPage.paymentHeading).toBeVisible();
  await checkoutPage.fillCreditCard(product.pliers.creditCard);
  await checkoutPage.checkPayment();
  await expect(checkoutPage.paymentSuccessMessage).toBeVisible();
  await checkoutPage.confirm();

  // Confirmation
  await expect(checkoutPage.orderConfirmationMessage).toBeVisible();
});
