// ABOUTME: TEST-LOGIN-001 - Verifies successful login with valid customer credentials.
// ABOUTME: Checks page elements, performs login, and asserts authenticated nav state.

import { test, expect } from '../fixtures';

test.describe('Login Tests', () => {
  test('TEST-LOGIN-001: Valid Login with Customer Credentials', async ({ loginPage }) => {
    await loginPage.goto();

    await expect(loginPage.loginHeading).toBeVisible();
    await expect(loginPage.emailInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.submitButton).toBeVisible();

    await loginPage.login('customer@practicesoftwaretesting.com', 'welcome01');

    await expect(loginPage.page).not.toHaveURL(/\/auth\/login/);
    await expect(loginPage.navMenu).toBeVisible();
    await expect(loginPage.userMenuButton).toBeVisible();
    await expect(loginPage.signInLink).not.toBeVisible();
  });
});
