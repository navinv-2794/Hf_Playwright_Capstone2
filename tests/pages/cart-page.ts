// ABOUTME: Page object for the cart page.
// ABOUTME: Encapsulates cart item locators and proceed-to-checkout action.

import { type Page, type Locator } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly proceedToCheckoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.proceedToCheckoutButton = page.getByRole('button', { name: 'Proceed to checkout' });
  }

  productItem(name: string): Locator {
    return this.page.locator('[data-test="product-name"]').filter({ hasText: name });
  }

  async proceedToCheckout() {
    await this.proceedToCheckoutButton.click();
  }
}
