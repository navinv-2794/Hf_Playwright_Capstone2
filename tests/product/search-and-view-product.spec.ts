// ABOUTME: TEST-PURCHASE-001 - Verifies product search returns correct results and the product detail page shows complete information.
// ABOUTME: Logs in as customer, searches for Pliers, and asserts all detail page elements.

import { test, expect } from '../fixtures';
import { readFileSync } from 'node:fs';
import path from 'node:path';

const users = JSON.parse(
  readFileSync(path.resolve(__dirname, '../../users.json'), 'utf8'),
) as { validUser: { email: string; password: string } };

test.describe('Product Purchase Tests', () => {
  test('TEST-PURCHASE-001: Search for a Product and View Details', async ({ loginPage, homePage, productDetailPage }) => {
    await loginPage.goto();
    await loginPage.login(users.validUser.email, users.validUser.password);
    await expect(loginPage.navMenu).toBeVisible();

    await homePage.goto();

    await expect(homePage.searchInput).toBeVisible();
    await homePage.search('Pliers');

    await expect(homePage.firstProductResult).toBeVisible();

    const pliersTile = homePage.productResult('Pliers');
    await expect(pliersTile).toHaveCount(1);
    await pliersTile.click();

    await expect(productDetailPage.heading('Pliers')).toBeVisible();
    await expect(productDetailPage.brand('ForgeFlex Tools')).toBeVisible();
    await expect(productDetailPage.nameText('Pliers')).toBeVisible();
    await expect(productDetailPage.price('$12.01')).toBeVisible();
    await expect(productDetailPage.productImage).toBeVisible();
    await expect(productDetailPage.description).toBeVisible();
    await expect(productDetailPage.quantityInput).toHaveValue('1');
    await expect(productDetailPage.addToCartButton).toBeVisible();
    await expect(productDetailPage.addToFavoritesButton).toBeVisible();
    await expect(productDetailPage.specsTable).toBeVisible();
    await expect(productDetailPage.relatedProductsHeading).toBeVisible();
  });
});
