import { test, expect } from '../fixtures/fixtures';

test.describe('Inventory', () => {

    test.beforeEach(async ({ loginPage }) => {
        await loginPage.goto();
        await loginPage.login('standard_user', 'secret_sauce');
    });

    test('products page is shown after login', async ({ inventoryPage }) => {
        await expect(inventoryPage.title).toHaveText('Products');
    });

    test('all products are displayed', async ({ inventoryPage }) => {
        await expect(inventoryPage.items).toHaveCount(6);
    });

    test('adding a product updates the cart badge', async ({ inventoryPage }) => {
        await inventoryPage.addBackpackToCart();

        await expect(inventoryPage.cartBadge).toHaveText('1');
    });

    test('removing a product clears the cart badge', async ({ inventoryPage }) => {
        await inventoryPage.addBackpackToCart();
        await expect(inventoryPage.cartBadge).toHaveText('1');

        await inventoryPage.removeBackpackFromCart();

        await expect(inventoryPage.cartBadge).not.toBeVisible();
    });

    test('products can be sorted by price from low to high', async ({ inventoryPage }) => {
        await inventoryPage.sortBy('lohi');

        await expect(inventoryPage.itemPrices).toHaveText([
            '$7.99', '$9.99', '$15.99', '$15.99', '$29.99', '$49.99',
        ]);
    });

});
