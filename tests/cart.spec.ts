import { test, expect } from '@playwright/test';
import { ProductsPage } from '../pages/ProductsPage';
import { ProductDetailsPage } from '../pages/ProductDetailsPage';
import { CartPage } from '../pages/CartPage';

test('Blue top is added to cart', async ({page})=> {

    const productsPage = new ProductsPage(page);
    const productDetailsPage = new ProductDetailsPage(page);
    const cartPage = new CartPage(page);

    await productsPage.open();
    await productsPage.search('Blue Top');
    await expect(productsPage.productName()).toHaveText('Blue Top');
    await productsPage.openFirstProduct();
    await productDetailsPage.addToCart();
    await productDetailsPage.viewCart();

    await expect(page).toHaveURL('https://automationexercise.com/view_cart');
    await expect(cartPage.productName('Blue Top')).toBeVisible();
    await expect(cartPage.productRow('Blue Top')).toHaveCount(1);
    await expect(cartPage.productPrice('Blue Top')).toHaveText('Rs. 500');
    await expect(cartPage.productQuantity('Blue Top')).toHaveText('1');
    await expect(cartPage.productTotal('Blue Top')).toHaveText('Rs. 500');
    })
