import { Page } from '@playwright/test';

export class HomePage {
  page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async open() {
    await this.page.goto('https://automationexercise.com/', { waitUntil: 'domcontentloaded' });
  }

  productsLink() {
    return this.page.getByRole('link', { name: 'Products' });
  }
}
