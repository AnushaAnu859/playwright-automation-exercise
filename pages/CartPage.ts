import { Page } from '@playwright/test';

export class CartPage {
  constructor(private readonly page: Page) {}

  productRow(name: string) {
    return this.page.getByRole('row').filter({ hasText: name });
  }

  productName(name: string) {
    return this.productRow(name).getByRole('link', { name });
  }

  productPrice(name: string) {
    return this.productRow(name).locator('.cart_price');
  }

  productQuantity(name: string) {
    return this.productRow(name).locator('.cart_quantity');
  }

  productTotal(name: string) {
    return this.productRow(name).locator('.cart_total');
  }

  async proceedToCheckout() {
    await this.page.getByText('Proceed To Checkout', { exact: true }).click();
  }
}
