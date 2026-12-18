# Test Automation Patterns

## Core Principle

All Playwright tests MUST use page object classes. Direct `page.*` call chains in test bodies are
forbidden. This rule applies to new tests and any test being refactored.

## Page Object Location and File Rules

- All page object files live under `tests/pages/`
- One page object class per file
- One file per page in the app
- File names: kebab-case with `-page.ts` suffix (e.g., `login-page.ts`, `home-page.ts`)
- Class names: PascalCase with `Page` suffix (e.g., `LoginPage`, `HomePage`)

## Class Structure

Declare all locators as `readonly` properties. Initialize them in the constructor. Never initialize
locators inside methods.

```ts
// tests/pages/login-page.ts
import { type Page, type Locator } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  readonly loginHeading: Locator;
  readonly navMenu: Locator;
  readonly userMenuButton: Locator;
  readonly signInLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.emailInput = page.getByLabel('Email address');
    this.passwordInput = page.locator('[data-test="password"]');
    this.submitButton = page.locator('[data-test="login-submit"]');
    this.loginHeading = page.getByRole('heading', { name: 'Login' });
    this.navMenu = page.locator('[data-test="nav-menu"]');
    this.userMenuButton = page.getByRole('button', { name: 'Jane Doe' });
    this.signInLink = page.getByRole('link', { name: /sign in/i });
  }

  async goto() {
    await this.page.goto('https://practicesoftwaretesting.com/auth/login');
  }

  async login(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }
}
```

## Using Page Objects in Tests

Instantiate page objects at the top of the test. Assertions stay in the test body — the page object
exposes locators so tests can assert against them directly.

```ts
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login-page';

test.describe('Login Tests', () => {
  test('TEST-LOGIN-001: Valid Login with Customer Credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await expect(loginPage.loginHeading).toBeVisible();
    await expect(loginPage.emailInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.submitButton).toBeVisible();

    await loginPage.login('customer@practicesoftwaretesting.com', 'welcome01');

    await expect(page).not.toHaveURL(/\/auth\/login/);
    await expect(loginPage.navMenu).toBeVisible();
    await expect(loginPage.userMenuButton).toBeVisible();
    await expect(loginPage.signInLink).not.toBeVisible();
  });
});
```

## Rules

1. **Locators belong in the page object constructor** — never create locators inline in a test body.
2. **Navigation methods encapsulate URLs** — tests call `page.goto()` on the page object, not
   directly on the Playwright `page` fixture.
3. **Interaction methods describe user intent** — name them after what the user does: `login()`,
   `search()`, `addToCart()`, `fillBillingAddress()`. Not `fillAndClick()` or `submitForm()`.
4. **Assertions stay in the test body** — page objects expose locators and perform actions; they do
   not call `expect()`.
5. **One class per page** — do not group multiple pages into a single class.
6. **Create the page object file if it does not exist** — when writing a new test for a page that
   has no page object yet, create the page object file first, then write the test.

## App Pages

| Page | File | Class |
|---|---|---|
| Login | `tests/pages/login-page.ts` | `LoginPage` |
| Home / Product listing | `tests/pages/home-page.ts` | `HomePage` |
| Product detail | `tests/pages/product-detail-page.ts` | `ProductDetailPage` |
| Cart | `tests/pages/cart-page.ts` | `CartPage` |
| Checkout | `tests/pages/checkout-page.ts` | `CheckoutPage` |
