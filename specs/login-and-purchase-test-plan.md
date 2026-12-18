# End-to-End Test Plan: Login and Product Purchase

**Application Under Test:** Practice Software Testing - Toolshop v5.0
**URL:** https://practicesoftwaretesting.com
**Date:** 2026-12-17

---

## Table of Contents

1. [Test Environment and Data](#test-environment-and-data)
2. [Login Tests](#login-tests)
3. [Product Purchase Tests](#product-purchase-tests)

---

## Test Environment and Data

### Test Accounts

| Role     | Email                                    | Password    |
|----------|------------------------------------------|-------------|
| Customer | customer@practicesoftwaretesting.com      | welcome01   |
| Admin    | admin@practicesoftwaretesting.com         | welcome01   |
| Customer2| customer2@practicesoftwaretesting.com     | welcome01   |

### Test Product

| Field    | Value                              |
|----------|------------------------------------|
| Name     | Pliers                             |
| Brand    | ForgeFlex Tools                    |
| Category | Pliers                             |
| Price    | $12.01                             |

### Billing Address (Test Data)

| Field        | Value                              |
|--------------|------------------------------------|
| Country      | United States of America (the)     |
| Postal Code  | 12345                              |
| House Number | 123                                |
| Street       | Test Street                        |
| City         | Test City                          |
| State        | Test State                         |

### Credit Card (Test Data)

| Field       | Value                 |
|-------------|-----------------------|
| Number      | 4111-1111-1111-1111   |
| Expiry      | 12/2027               |
| CVV         | 123                   |
| Holder      | Test Automation       |

### Key Selectors and Page Elements

| Element                | Selector / Locator                           |
|------------------------|----------------------------------------------|
| Email field            | `getByLabel('Email address')`                |
| Password field         | `[data-test="password"]`                     |
| Login button           | `[data-test="login-submit"]`                 |
| Nav menu (logged in)   | `[data-test="nav-menu"]`                     |
| Search input           | `[data-test="search-query"]`                 |
| Search submit          | `[data-test="search-submit"]`                |
| Product name (results) | `[data-test="product-name"]`                 |
| Add to cart            | `[data-test="add-to-cart"]`                  |
| Cart quantity badge    | `[data-test="cart-quantity"]`                |
| Cart nav link          | `[data-test="nav-cart"]`                     |

---

## Login Tests

### TEST-LOGIN-001: Valid Login with Customer Credentials

**Priority:** Critical

**Preconditions:**
- Browser is open with no active session (no cookies/storage from prior login)
- User navigates to https://practicesoftwaretesting.com/auth/login

**Steps:**

1. Verify the login page loads and displays the "Login" heading
2. Verify the email input field is visible with label "Email address"
3. Verify the password input field is visible
4. Verify the "Login" submit button is visible
5. Enter `customer@practicesoftwaretesting.com` in the email field
6. Enter `welcome01` in the password field
7. Click the "Login" submit button

**Expected Results:**
- User is redirected away from the login page (URL no longer contains `/auth/login`)
- The navigation menu (`[data-test="nav-menu"]`) becomes visible
- The user's name "Jane Doe" appears in the navigation bar as a menu button
- The "Sign in" / login link is no longer visible in the navigation

**Success Criteria:** User is authenticated and the navigation reflects the logged-in state.

---

### TEST-LOGIN-002: Invalid Login with Wrong Password

**Priority:** Critical

**Preconditions:**
- Browser is open with no active session
- User navigates to https://practicesoftwaretesting.com/auth/login

**Steps:**

1. Enter `customer@practicesoftwaretesting.com` in the email field
2. Enter `wrongpassword` in the password field
3. Click the "Login" submit button

**Expected Results:**
- User remains on the login page
- An error message is displayed indicating invalid credentials (e.g., "Invalid email or password")
- The email field retains the entered value
- No navigation menu for a logged-in user appears

**Success Criteria:** Login is rejected and an appropriate error message is shown.

---

### TEST-LOGIN-003: Invalid Login with Non-Existent Email

**Priority:** Critical

**Preconditions:**
- Browser is open with no active session
- User navigates to https://practicesoftwaretesting.com/auth/login

**Steps:**

1. Enter `nonexistent@example.com` in the email field
2. Enter `welcome01` in the password field
3. Click the "Login" submit button

**Expected Results:**
- User remains on the login page
- An error message is displayed indicating invalid credentials
- No navigation menu for a logged-in user appears

**Success Criteria:** Login is rejected with an error message; the system does not reveal whether the email exists.

---

### TEST-LOGIN-004: Login with Empty Email Field

**Priority:** High

**Preconditions:**
- Browser is open with no active session
- User navigates to https://practicesoftwaretesting.com/auth/login

**Steps:**

1. Leave the email field empty
2. Enter `welcome01` in the password field
3. Click the "Login" submit button

**Expected Results:**
- User remains on the login page
- A validation message appears for the email field (e.g., "Email is required")
- No network request to the login API is made (client-side validation)

**Success Criteria:** Client-side validation prevents submission and displays an appropriate error.

---

### TEST-LOGIN-005: Login with Empty Password Field

**Priority:** High

**Preconditions:**
- Browser is open with no active session
- User navigates to https://practicesoftwaretesting.com/auth/login

**Steps:**

1. Enter `customer@practicesoftwaretesting.com` in the email field
2. Leave the password field empty
3. Click the "Login" submit button

**Expected Results:**
- User remains on the login page
- A validation message appears for the password field (e.g., "Password is required")
- No network request to the login API is made (client-side validation)

**Success Criteria:** Client-side validation prevents submission and displays an appropriate error.

---

### TEST-LOGIN-006: Login with Both Fields Empty

**Priority:** High

**Preconditions:**
- Browser is open with no active session
- User navigates to https://practicesoftwaretesting.com/auth/login

**Steps:**

1. Leave both the email and password fields empty
2. Click the "Login" submit button

**Expected Results:**
- User remains on the login page
- Validation messages appear for both fields
- No network request to the login API is made

**Success Criteria:** Both fields show validation errors and form submission is blocked.

---

### TEST-LOGIN-007: Login with Invalid Email Format

**Priority:** Medium

**Preconditions:**
- Browser is open with no active session
- User navigates to https://practicesoftwaretesting.com/auth/login

**Steps:**

1. Enter `not-an-email` in the email field
2. Enter `welcome01` in the password field
3. Click the "Login" submit button

**Expected Results:**
- User remains on the login page
- A validation message appears indicating the email format is invalid (e.g., "Email format is invalid")
- Form submission is prevented or the server returns an appropriate error

**Success Criteria:** Invalid email format is caught and reported to the user.

---

### TEST-LOGIN-008: Login Page UI Elements Verification

**Priority:** Medium

**Preconditions:**
- Browser is open with no active session
- User navigates to https://practicesoftwaretesting.com/auth/login

**Steps:**

1. Verify the page title contains "Practice Software Testing"
2. Verify the login form heading "Login" is visible
3. Verify the email input field is present with label "Email address"
4. Verify the password input field is present
5. Verify the "Login" submit button is present and enabled
6. Verify a "Register your account" link is visible and navigates to the registration page
7. Verify a "Forgot Password?" link is visible
8. Verify the navigation bar is visible with the site logo/name "Practice Software Testing - Toolshop"

**Expected Results:**
- All listed UI elements are present on the page
- The "Register your account" link points to the registration page
- The "Forgot Password?" link points to the forgot-password flow

**Success Criteria:** All expected UI elements are present and properly labeled.

---

### TEST-LOGIN-009: Logout Functionality

**Priority:** Critical

**Preconditions:**
- User is logged in as `customer@practicesoftwaretesting.com` (complete TEST-LOGIN-001 first)

**Steps:**

1. Verify the user menu button showing "Jane Doe" is visible in the navigation bar
2. Click the user menu button ("Jane Doe")
3. Verify a dropdown menu appears with a "Sign out" option
4. Click "Sign out"

**Expected Results:**
- User is redirected to the login page or the home page
- The navigation no longer shows the user's name
- The "Sign in" link reappears in the navigation
- Attempting to access a protected page (e.g., account/profile) redirects to login

**Success Criteria:** Session is terminated and the user is returned to an unauthenticated state.

---

### TEST-LOGIN-010: Login Preserves Intended Destination

**Priority:** Low

**Preconditions:**
- Browser is open with no active session

**Steps:**

1. Navigate directly to the checkout page (https://practicesoftwaretesting.com/checkout)
2. Verify the user is redirected to or shown the login page
3. Enter valid credentials (`customer@practicesoftwaretesting.com` / `welcome01`)
4. Click the "Login" submit button

**Expected Results:**
- After login, the user is taken to the checkout flow or the page they originally attempted to visit
- The user does not need to navigate back manually

**Success Criteria:** Login redirects the user to their intended destination when applicable.

---

## Product Purchase Tests

### TEST-PURCHASE-001: Search for a Product and View Details

**Priority:** Critical

**Preconditions:**
- User is logged in as `customer@practicesoftwaretesting.com`
- User is on the home page (https://practicesoftwaretesting.com)

**Steps:**

1. Verify the search bar (`[data-test="search-query"]`) is visible on the home page
2. Enter "Pliers" in the search bar
3. Click the search submit button (`[data-test="search-submit"]`)
4. Verify search results are displayed
5. Verify a product named exactly "Pliers" appears in the results (`[data-test="product-name"]`)
6. Click on the "Pliers" product name

**Expected Results:**
- The search returns results containing "Pliers"
- Clicking the product navigates to the product detail page
- The product detail page shows:
  - Product heading "Pliers" (h1)
  - Category: "Pliers"
  - Brand: "ForgeFlex Tools"
  - Price: "$12.01"
  - Product image
  - Product description
  - Quantity selector (default value 1)
  - "Add to cart" button
  - "Add to favourites" button
  - Specifications table (Handle Material, Length, Material, Warranty, Weight)
  - Related products section

**Success Criteria:** Product search returns correct results and the product detail page shows complete information.

---

### TEST-PURCHASE-002: Add Product to Cart

**Priority:** Critical

**Preconditions:**
- User is logged in as `customer@practicesoftwaretesting.com`
- User is on the product detail page for "Pliers" (complete TEST-PURCHASE-001 steps 1-6)

**Steps:**

1. Verify the quantity field shows "1"
2. Click the "Add to cart" button (`[data-test="add-to-cart"]`)
3. Verify the cart quantity badge (`[data-test="cart-quantity"]`) updates to show "1"

**Expected Results:**
- The product is added to the cart
- The cart icon in the navigation bar shows a badge with "1"
- A success indicator (toast notification or visual feedback) may appear

**Success Criteria:** Cart badge reflects the added item count.

---

### TEST-PURCHASE-003: Verify Cart Contents

**Priority:** Critical

**Preconditions:**
- User has added "Pliers" to the cart (complete TEST-PURCHASE-002)

**Steps:**

1. Click the cart icon in the navigation bar (`[data-test="nav-cart"]`)
2. Verify the cart page loads
3. Verify the product name "Pliers" is visible in the cart items
4. Verify the quantity shows 1
5. Verify the price is displayed
6. Verify a "Proceed to checkout" button is visible

**Expected Results:**
- The cart page lists the "Pliers" product
- Product name, quantity, and price are correctly displayed
- The "Proceed to checkout" button is enabled

**Success Criteria:** Cart accurately reflects the items added and allows proceeding to checkout.

---

### TEST-PURCHASE-004: Complete Checkout - Full Purchase Flow

**Priority:** Critical

**Preconditions:**
- User is logged in as `customer@practicesoftwaretesting.com`
- Cart contains "Pliers" (quantity 1)
- User is on the cart page

**Steps:**

1. Click the "Proceed to checkout" button on the cart page
2. **Sign-in Step:** If a sign-in/verification step appears, click "Proceed to checkout" again to continue as the logged-in user
3. **Billing Address Step:**
   a. Verify the "Billing Address" heading is visible
   b. Select "United States of America (the)" from the Country dropdown
   c. Enter "12345" in the Postal code field
   d. Enter "123" in the House number field
   e. Enter "Test Street" in the Street field
   f. Enter "Test City" in the City field
   g. Enter "Test State" in the State field
   h. Click the "Proceed to checkout" or "Continue" button
4. **Payment Step:**
   a. Verify the "Payment" heading is visible
   b. Select "Credit Card" from the Payment Method dropdown
   c. Enter "4111-1111-1111-1111" in the Credit Card Number field
   d. Enter "12/2027" in the Expiration Date field
   e. Enter "123" in the CVV field
   f. Enter "Test Automation" in the Card Holder Name field
   g. Click the "Check payment" button
   h. Verify the message "Payment was successful" appears
   i. Click the "Confirm" button
5. **Confirmation Step:**
   a. Verify a confirmation message appears: "Thanks for your order! Your invoice number is INV-XXXXXXX"

**Expected Results:**
- Each step transitions smoothly to the next
- Billing address fields accept the provided values
- Payment processing succeeds with the test credit card
- A confirmation page displays with a unique invoice number

**Success Criteria:** Order is placed successfully and an invoice number is generated.

---

### TEST-PURCHASE-005: Verify Order Confirmation Contains Invoice Number

**Priority:** Critical

**Preconditions:**
- Complete TEST-PURCHASE-004 through the confirmation step

**Steps:**

1. Verify the confirmation message text matches the pattern: "Thanks for your order! Your invoice number is INV-XXXXXXX"
2. Verify the invoice number follows the expected format (starts with "INV-" followed by alphanumeric characters)

**Expected Results:**
- The confirmation page displays a thank-you message
- An invoice number in the expected format is present

**Success Criteria:** Invoice number is generated and displayed in the correct format.

---

### TEST-PURCHASE-006: Increase Product Quantity Before Adding to Cart

**Priority:** High

**Preconditions:**
- User is logged in
- User is on the product detail page for "Pliers"

**Steps:**

1. Verify the quantity spinner shows "1"
2. Click the "Increase quantity" button to increase quantity to 2
3. Verify the quantity field now shows "2"
4. Click the "Add to cart" button
5. Verify the cart quantity badge shows "2"

**Expected Results:**
- Quantity increments correctly with the increase button
- The cart reflects the updated quantity

**Success Criteria:** Multiple quantities of the same product can be added to the cart.

---

### TEST-PURCHASE-007: Decrease Product Quantity on Detail Page

**Priority:** Medium

**Preconditions:**
- User is logged in
- User is on the product detail page for "Pliers"

**Steps:**

1. Click the "Increase quantity" button to set quantity to 3
2. Click the "Decrease quantity" button once
3. Verify the quantity field shows "2"
4. Click the "Decrease quantity" button again
5. Verify the quantity field shows "1"
6. Click the "Decrease quantity" button again
7. Verify the quantity does not go below 1

**Expected Results:**
- Quantity decrements correctly with the decrease button
- Quantity cannot be reduced below 1

**Success Criteria:** Quantity controls enforce a minimum value of 1.

---

### TEST-PURCHASE-008: Remove Item from Cart

**Priority:** High

**Preconditions:**
- User is logged in
- Cart contains at least one product
- User navigates to the cart page

**Steps:**

1. Verify the product is listed in the cart
2. Click the remove/delete button for the product
3. Verify the product is removed from the cart
4. Verify the cart shows an empty state or message (e.g., "There are no items in your cart")
5. Verify the cart quantity badge in the navigation is no longer visible or shows "0"

**Expected Results:**
- The item is removed from the cart
- The cart page reflects the empty state
- The navigation cart badge updates accordingly

**Success Criteria:** Items can be removed from the cart and the UI updates correctly.

---

### TEST-PURCHASE-009: Proceed to Checkout with Empty Cart

**Priority:** High

**Preconditions:**
- User is logged in
- Cart is empty (no items added, or all items removed)

**Steps:**

1. Navigate to the cart page via `[data-test="nav-cart"]`
2. Verify the cart shows an empty state
3. Verify there is no "Proceed to checkout" button, or if present, it is disabled
4. Alternatively, if the button is clickable, click it and verify an appropriate message is shown

**Expected Results:**
- The user cannot proceed to checkout with an empty cart
- An appropriate empty-cart message is displayed

**Success Criteria:** Checkout is blocked when the cart is empty.

---

### TEST-PURCHASE-010: Checkout Without Being Logged In

**Priority:** High

**Preconditions:**
- Browser is open with no active session (user is not logged in)

**Steps:**

1. Navigate to the home page
2. Search for "Pliers" and click on the product
3. Add the product to the cart
4. Navigate to the cart page
5. Click "Proceed to checkout"
6. Observe the behavior at the checkout sign-in step

**Expected Results:**
- The checkout flow includes a sign-in step that requires the user to log in before proceeding
- The user is prompted to log in or register
- After logging in, the checkout continues with the items still in the cart

**Success Criteria:** Unauthenticated users are prompted to log in during checkout, and the cart is preserved.

---

### TEST-PURCHASE-011: Billing Address Validation - Required Fields

**Priority:** High

**Preconditions:**
- User is logged in
- Cart contains at least one product
- User has proceeded to the billing address step of checkout

**Steps:**

1. Leave all billing address fields empty
2. Click the "Proceed to checkout" or "Continue" button
3. Verify validation messages appear for required fields (Country, Postal code, House number, Street, City, State)

**Expected Results:**
- Each required field displays a validation error
- The form does not advance to the payment step
- Validation messages clearly indicate which fields are required

**Success Criteria:** All required billing fields are enforced with client-side validation.

---

### TEST-PURCHASE-012: Payment Validation - Required Fields

**Priority:** High

**Preconditions:**
- User is logged in
- Cart contains at least one product
- User has completed the billing address step and is on the payment step

**Steps:**

1. Select "Credit Card" as the payment method
2. Leave all credit card fields empty
3. Click the "Check payment" button
4. Verify validation messages appear for required fields

**Expected Results:**
- Validation errors are shown for Credit Card Number, Expiration Date, CVV, and Card Holder Name
- The payment is not processed

**Success Criteria:** Payment form enforces required fields before processing.

---

### TEST-PURCHASE-013: Payment with Invalid Credit Card Number

**Priority:** Medium

**Preconditions:**
- User is logged in
- Cart contains at least one product
- User is on the payment step of checkout

**Steps:**

1. Select "Credit Card" as the payment method
2. Enter "1234-5678-9012-3456" (invalid card number) in the Credit Card Number field
3. Enter "12/2027" in the Expiration Date field
4. Enter "123" in the CVV field
5. Enter "Test Automation" in the Card Holder Name field
6. Click the "Check payment" button

**Expected Results:**
- The payment is rejected
- An error message indicates the card number is invalid

**Success Criteria:** Invalid credit card numbers are rejected with a clear error.

---

### TEST-PURCHASE-014: Product Detail Page - Add to Favourites

**Priority:** Low

**Preconditions:**
- User is logged in
- User is on the product detail page for "Pliers"

**Steps:**

1. Verify the "Add to favourites" button is visible
2. Click the "Add to favourites" button
3. Verify visual feedback indicates the product was added to favourites

**Expected Results:**
- The favourite action is confirmed with visual feedback (button state change, toast message, etc.)
- The product appears in the user's favourites list (if accessible)

**Success Criteria:** Products can be added to favourites from the detail page.

---

### TEST-PURCHASE-015: Search with No Results

**Priority:** Medium

**Preconditions:**
- User is on the home page

**Steps:**

1. Enter "xyznonexistentproduct999" in the search bar
2. Click the search submit button
3. Verify the results area displays a "no results" state

**Expected Results:**
- No products are listed
- An appropriate "no results" or empty state message is displayed

**Success Criteria:** Searching for a non-existent product shows a clear empty state.

---

### TEST-PURCHASE-016: Navigate to Product via Category Instead of Search

**Priority:** Medium

**Preconditions:**
- User is on the home page

**Steps:**

1. Click the "Categories" button in the navigation bar
2. Verify a dropdown or submenu of categories appears
3. Select a category (e.g., "Pliers" if available)
4. Verify the product listing filters to show only products in that category
5. Click on a product to view its detail page

**Expected Results:**
- Categories are navigable from the main menu
- Selecting a category filters the product listing correctly
- Product detail pages are accessible from category listings

**Success Criteria:** Products can be found and accessed through category navigation.

---

### TEST-PURCHASE-017: Cart Persistence Across Navigation

**Priority:** Medium

**Preconditions:**
- User is logged in
- User has added "Pliers" to the cart

**Steps:**

1. Verify the cart badge shows "1"
2. Navigate to the Contact page
3. Navigate back to the Home page
4. Verify the cart badge still shows "1"
5. Navigate to the cart page
6. Verify "Pliers" is still in the cart

**Expected Results:**
- Cart contents persist as the user navigates between pages
- The cart badge count remains accurate

**Success Criteria:** Cart state is maintained across page navigation within the same session.

---

### TEST-PURCHASE-018: Multiple Products in Cart

**Priority:** Medium

**Preconditions:**
- User is logged in
- Cart is empty

**Steps:**

1. Navigate to the home page
2. Search for "Pliers" and add it to the cart from the detail page
3. Navigate back to the home page
4. Search for a different product (e.g., "Combination Pliers" or another available product)
5. Add the second product to the cart
6. Navigate to the cart page

**Expected Results:**
- Both products are listed in the cart
- Each product shows its correct name, quantity, and price
- The cart badge shows "2"
- The total price reflects the sum of both products

**Success Criteria:** Multiple distinct products can be added to and viewed in the cart simultaneously.

---

### TEST-PURCHASE-019: Change Quantity in Cart Page

**Priority:** Medium

**Preconditions:**
- User is logged in
- Cart contains "Pliers" with quantity 1
- User is on the cart page

**Steps:**

1. Locate the quantity field or controls for "Pliers" in the cart
2. Increase the quantity to 3 (using the quantity input or increment button)
3. Verify the line item total updates to reflect quantity 3
4. Verify the cart total updates accordingly

**Expected Results:**
- Quantity can be changed on the cart page
- Line item and cart totals update dynamically

**Success Criteria:** Cart quantities can be adjusted and totals recalculate correctly.

---

### TEST-PURCHASE-020: Complete Purchase with Different Payment Method

**Priority:** Low

**Preconditions:**
- User is logged in
- Cart contains at least one product
- User has completed the billing address step

**Steps:**

1. On the payment step, verify the Payment Method dropdown is visible
2. Check what payment options are available (e.g., Credit Card, Bank Transfer, Gift Card, Buy Now Pay Later)
3. Select an alternative payment method (e.g., "Bank Transfer")
4. Fill in the required fields for that payment method
5. Complete the payment flow

**Expected Results:**
- Alternative payment methods are available in the dropdown
- Each payment method shows its own set of required fields
- Payment can be completed with the alternative method

**Success Criteria:** Multiple payment methods are supported and functional.

---

## Summary

| Test Area         | Total Tests | Critical | High | Medium | Low |
|-------------------|-------------|----------|------|--------|-----|
| Login             | 10          | 4        | 3    | 2      | 1   |
| Product Purchase  | 20          | 5        | 6    | 7      | 2   |
| **Total**         | **30**      | **9**    | **9**| **9**  | **3**|

### Notes

- All tests assume a fresh browser state unless preconditions specify otherwise.
- The application is an Angular SPA, so page transitions are client-side route changes rather than full page reloads.
- The app resets its database periodically, so test data (placed orders, favourites) may not persist between sessions.
- The `data-test` attributes provide stable selectors for automation -- prefer these over CSS classes or XPath.
- The checkout flow has multiple steps: Cart -> Sign-in (if needed) -> Billing Address -> Payment -> Confirmation.
