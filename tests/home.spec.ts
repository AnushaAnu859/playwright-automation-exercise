import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test('Automation Exercise', async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.open();
  await expect(homePage.productsLink()).toBeVisible();
});
