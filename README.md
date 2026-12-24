# Playwright Automation Exercise Tests

This is a TypeScript and Playwright test suite for the public [Automation Exercise](https://automationexercise.com/) practice website. It covers product search, adding a product to the cart, login, and checkout.

## What the tests check

- The home page shows the Products link.
- Searching for Blue Top shows the matching product.
- Adding Blue Top to the cart shows the correct product, price, quantity, and total.
- Incorrect credentials show the login error.
- A new test account can log in.
- A logged-in customer can review the delivery and billing addresses, place an order with practice card data, and see the order confirmation.

The login and checkout tests create unique accounts through the site's practice API and delete them after use. Each test uses its own browser context. Locators and page actions live in `pages/`; test files contain the scenarios and assertions.

## Run locally

Requirements: Node.js, npm, and Google Chrome.

```bash
npm ci
npm test
```

The default command uses installed Google Chrome. To run the other configured browser projects, first install their Playwright browsers, then run:

```bash
npx playwright install
npm run test:all-browsers
```

Open the HTML report with `npm run test:report`.

## Project layout

- `pages/` — page objects and their locators
- `tests/` — UI scenarios and assertions
- `tests/support/accounts.ts` — API setup and cleanup for test accounts
- `playwright.config.ts` — browser, retry, worker, and report settings
- `.github/workflows/playwright.yml` — Chromium run on pushes and pull requests

The suite uses one worker because the public practice site sometimes returns a "queue full" page under load. A failed test is retried once locally and twice in CI. The payment step uses dummy card data on the practice website; it does not make a real purchase.
