// ABOUTME: Page object for a product detail page.
// ABOUTME: Encapsulates add-to-cart, cart badge, and nav-cart locators.

import { type Page, type Locator } from '@playwright/test';

export class ProductDetailPage {
  readonly page: Page;
  readonly addToCartButton: Locator;
  readonly cartQuantityBadge: Locator;
  readonly navCartLink: Locator;
  readonly description: Locator;
  readonly quantityInput: Locator;
  readonly addToFavoritesButton: Locator;
  readonly productImage: Locator;
  readonly relatedProductsHeading: Locator;
  readonly specsTable: Locator;

  constructor(page: Page) {
    this.page = page;
    this.addToCartButton = page.locator('[data-test="add-to-cart"]');
    this.cartQuantityBadge = page.locator('[data-test="cart-quantity"]');
    this.navCartLink = page.locator('[data-test="nav-cart"]');
    this.description = page.locator('[data-test="product-description"]');
    this.quantityInput = page.locator('[data-test="quantity"]');
    this.addToFavoritesButton = page.locator('[data-test="add-to-favorites"]');
    this.productImage = page.locator('img[alt]').first();
    this.relatedProductsHeading = page.getByRole('heading', { name: 'Related products' });
    this.specsTable = page.locator('table');
  }

  heading(productName: string): Locator {
    return this.page.getByRole('heading', { name: productName, exact: true });
  }

  brand(name: string): Locator {
    return this.page.getByText(name);
  }

  nameText(name: string): Locator {
    return this.page.getByText(name).first();
  }

  price(amount: string): Locator {
    return this.page.getByText(amount);
  }

  async addToCart() {
    await this.addToCartButton.click();
  }

  async goToCart() {
    await this.navCartLink.click();
  }
}
