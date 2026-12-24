import { test, expect } from '@playwright/test';
import { createAccount, deleteAccount, newTestAccount } from './support/accounts';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { ProductDetailsPage } from '../pages/ProductDetailsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { PaymentPage } from '../pages/PaymentPage';

test('logged-in customer can review and place an order', async ({ page, request }) => {
  const account = newTestAccount();
  await createAccount(request, account);
  try {
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.login(account.email, account.password);
    await expect(loginPage.loggedInUser(account.name)).toBeVisible();

    const productsPage = new ProductsPage(page);
    await productsPage.open();
    await productsPage.search('Blue Top');
    await productsPage.openFirstProduct();

    const detailsPage = new ProductDetailsPage(page);
    await detailsPage.addToCart();
    await detailsPage.viewCart();

    const cartPage = new CartPage(page);
    await expect(cartPage.productRow('Blue Top')).toHaveCount(1);
    await expect(cartPage.productTotal('Blue Top')).toHaveText('Rs. 500');
    await cartPage.proceedToCheckout();

    const checkoutPage = new CheckoutPage(page);
    await expect(checkoutPage.deliveryAddress()).toContainText('Playwright QA');
    await expect(checkoutPage.deliveryAddress()).toContainText('Bangalore');
    await expect(checkoutPage.billingAddress()).toContainText('Playwright QA');
    await expect(checkoutPage.orderRow('Blue Top')).toHaveCount(1);
    await checkoutPage.enterComment('Practice order created by Playwright');
    await checkoutPage.placeOrder();

    const paymentPage = new PaymentPage(page);
    await paymentPage.enterPracticeCard();
    await paymentPage.confirmOrder();
    await expect(paymentPage.orderPlacedHeading()).toBeVisible();
    await expect(paymentPage.confirmationMessage()).toBeVisible();
  } finally {
    await deleteAccount(request, account);
  }
});
