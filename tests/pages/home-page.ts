// ABOUTME: Page object for the home / product-listing page at /.
// ABOUTME: Encapsulates the search bar and product result locators.

import { type Page, type Locator } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly searchInput: Locator;
  readonly searchSubmitButton: Locator;
  readonly firstProductResult: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchInput = page.locator('[data-test="search-query"]');
    this.searchSubmitButton = page.locator('[data-test="search-submit"]');
    this.firstProductResult = page.locator('[data-test="product-name"]').first();
  }

  async goto() {
    await this.page.goto('https://practicesoftwaretesting.com');
  }

  async search(query: string) {
    await this.searchInput.fill(query);
    await this.searchSubmitButton.click();
  }

  productResult(name: string): Locator {
    const exact = new RegExp(`^\\s*${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*$`);
    return this.page.locator('[data-test="product-name"]').filter({ hasText: exact });
  }
}
