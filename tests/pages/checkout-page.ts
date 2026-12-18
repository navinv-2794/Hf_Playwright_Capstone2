// ABOUTME: Page object for the multi-step checkout flow (billing, payment, confirmation).
// ABOUTME: Exports BillingAddress and CreditCard types used by the fixture data.

import { type Page, type Locator } from '@playwright/test';

export interface BillingAddress {
  country: string;
  postalCode: string;
  houseNumber: string;
  street: string;
  city: string;
  state: string;
}

export interface CreditCard {
  number: string;
  expiry: string;
  cvv: string;
  holder: string;
}

export class CheckoutPage {
  readonly page: Page;
  readonly proceedToCheckoutButton: Locator;
  readonly billingAddressHeading: Locator;
  readonly countryDropdown: Locator;
  readonly postalCodeInput: Locator;
  readonly houseNumberInput: Locator;
  readonly streetInput: Locator;
  readonly cityInput: Locator;
  readonly stateInput: Locator;
  readonly continueButton: Locator;
  readonly paymentHeading: Locator;
  readonly paymentMethodDropdown: Locator;
  readonly creditCardNumberInput: Locator;
  readonly expirationDateInput: Locator;
  readonly cvvInput: Locator;
  readonly cardHolderNameInput: Locator;
  readonly checkPaymentButton: Locator;
  readonly paymentSuccessMessage: Locator;
  readonly confirmButton: Locator;
  readonly orderConfirmationMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.proceedToCheckoutButton = page.getByRole('button', { name: 'Proceed to checkout' });
    this.billingAddressHeading = page.getByRole('heading', { name: 'Billing Address' });
    this.countryDropdown = page.getByLabel('Country');
    this.postalCodeInput = page.getByLabel('Postal code');
    this.houseNumberInput = page.getByLabel('House number');
    this.streetInput = page.getByLabel('Street');
    this.cityInput = page.getByLabel('City');
    this.stateInput = page.getByLabel('State');
    this.continueButton = page.getByRole('button', { name: /continue|proceed/i }).last();
    this.paymentHeading = page.getByRole('heading', { name: 'Payment' });
    this.paymentMethodDropdown = page.getByLabel('Payment Method');
    this.creditCardNumberInput = page.getByLabel('Credit Card Number');
    this.expirationDateInput = page.getByLabel('Expiration Date');
    this.cvvInput = page.getByLabel('CVV');
    this.cardHolderNameInput = page.getByLabel('Card Holder Name');
    this.checkPaymentButton = page.getByRole('button', { name: 'Check payment' });
    this.paymentSuccessMessage = page.getByText('Payment was successful');
    this.confirmButton = page.getByRole('button', { name: 'Confirm' });
    this.orderConfirmationMessage = page.getByText(/Thanks for your order! Your invoice number is/i);
  }

  async skipSignInStep() {
    await this.proceedToCheckoutButton.click();
  }

  async fillBillingAddress(address: BillingAddress) {
    await this.countryDropdown.selectOption({ label: address.country });
    await this.postalCodeInput.fill(address.postalCode);
    await this.houseNumberInput.fill(address.houseNumber);
    await this.streetInput.fill(address.street);
    await this.cityInput.fill(address.city);
    await this.stateInput.fill(address.state);
    await this.continueButton.click();
  }

  async fillCreditCard(card: CreditCard) {
    await this.paymentMethodDropdown.selectOption({ label: 'Credit Card' });
    await this.creditCardNumberInput.fill(card.number);
    await this.expirationDateInput.fill(card.expiry);
    await this.cvvInput.fill(card.cvv);
    await this.cardHolderNameInput.fill(card.holder);
  }

  async checkPayment() {
    await this.checkPaymentButton.click();
  }

  async confirm() {
    await this.confirmButton.click();
  }
}
