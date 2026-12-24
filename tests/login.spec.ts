import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { createAccount, deleteAccount, newTestAccount } from './support/accounts';

test('shows an error for incorrect login credentials', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login('gghy@gmail.com', '123');
  await expect(loginPage.errorMessage()).toBeVisible();
});

test('logs in with an account created for the test', async ({ page, request }) => {
  const account = newTestAccount();
  await createAccount(request, account);
  try {
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.login(account.email, account.password);
    await expect(loginPage.loggedInUser(account.name)).toBeVisible();
  } finally {
    await deleteAccount(request, account);
  }
});
