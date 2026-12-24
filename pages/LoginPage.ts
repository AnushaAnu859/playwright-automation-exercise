import { Page } from '@playwright/test';

export class LoginPage {
  constructor(private readonly page: Page) {}

  async open() {
    await this.page.goto('https://automationexercise.com/login', { waitUntil: 'domcontentloaded' });
  }

  async login(email: string, password: string) {
    await this.page.locator('[data-qa="login-email"]').fill(email);
    await this.page.locator('[data-qa="login-password"]').fill(password);
    await this.page.locator('[data-qa="login-button"]').click();
  }

  errorMessage() {
    return this.page.getByText('Your email or password is incorrect!', { exact: true });
  }

  loggedInUser(name: string) {
    return this.page.getByText('Logged in as ' + name, { exact: true });
  }
}
