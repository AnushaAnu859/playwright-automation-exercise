import { Page } from '@playwright/test';

export class ProductsPage {
  constructor(private readonly page: Page) {}

  productName() {
    return this.page.locator('.productinfo').first().locator('p');
  }

  searchResultsHeading() {
    return this.page.getByText('Searched Products', { exact: true });
  }

  async open() {
    await this.page.goto('https://automationexercise.com/products', { waitUntil: 'domcontentloaded' });
  }

  async search(productName: string) {
    await this.page.getByPlaceholder('Search Product').fill(productName);
    await this.page.locator('#submit_search').click();
  }

  async openFirstProduct() {
    await this.page.getByRole('link', { name: 'View Product' }).first().click();
  }
}
