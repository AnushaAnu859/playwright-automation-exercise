import { test, expect } from '@playwright/test';
import { ProductsPage } from '../pages/ProductsPage';

test('Search shows blue top', async ({page})=> {

    const productsPage=new ProductsPage(page);


    await productsPage.open();
    await expect(page).toHaveURL('https://automationexercise.com/products');
    await productsPage.search('Blue Top');
    await expect(page).toHaveURL('https://automationexercise.com/products?search=Blue%20Top');
    await expect(productsPage.searchResultsHeading()).toBeVisible();
    await expect(productsPage.productName()).toHaveText('Blue Top');

    });
