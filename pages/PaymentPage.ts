import { Page } from '@playwright/test';

export class PaymentPage {
  constructor(private readonly page: Page) {}

  async enterPracticeCard() {
    await this.page.locator('[data-qa="name-on-card"]').fill('Playwright QA');
    await this.page.locator('[data-qa="card-number"]').fill('4111111111111111');
    await this.page.locator('[data-qa="cvc"]').fill('123');
    await this.page.locator('[data-qa="expiry-month"]').fill('12');
    await this.page.locator('[data-qa="expiry-year"]').fill('2030');
  }

  async confirmOrder() {
    await this.page.locator('[data-qa="pay-button"]').click();
  }

  orderPlacedHeading() {
    return this.page.getByRole('heading', { name: 'Order Placed!' });
  }

  confirmationMessage() {
    return this.page.getByText('Congratulations! Your order has been confirmed!', { exact: true });
  }
}
