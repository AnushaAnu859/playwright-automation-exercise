import { Page } from '@playwright/test';

export class ProductDetailsPage {
  constructor(private readonly page: Page) {}

  async addToCart() {
    await this.page.getByRole('button', { name: 'Add to cart' }).click();
  }

  async viewCart() {
    await this.page.getByRole('link', { name: 'View Cart' }).click();
  }
}
