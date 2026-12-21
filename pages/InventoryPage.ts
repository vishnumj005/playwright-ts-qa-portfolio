import { type Page, type Locator } from '@playwright/test';

export class InventoryPage {
    readonly title: Locator;
    readonly items: Locator;
    readonly itemPrices: Locator;
    readonly cartBadge: Locator;
    readonly sortDropdown: Locator;
    readonly addBackpackButton: Locator;
    readonly removeBackpackButton: Locator;

    constructor(page: Page) {
        this.title = page.getByTestId('title');
        this.items = page.getByTestId('inventory-item');
        this.itemPrices = page.getByTestId('inventory-item-price');
        this.cartBadge = page.getByTestId('shopping-cart-badge');
        this.sortDropdown = page.getByTestId('product-sort-container');
        this.addBackpackButton = page.getByTestId('add-to-cart-sauce-labs-backpack');
        this.removeBackpackButton = page.getByTestId('remove-sauce-labs-backpack');
    }

    async addBackpackToCart(): Promise<void> {
        await this.addBackpackButton.click();
    }

    async removeBackpackFromCart(): Promise<void> {
        await this.removeBackpackButton.click();
    }

    async sortBy(option: 'az' | 'za' | 'lohi' | 'hilo'): Promise<void> {
        await this.sortDropdown.selectOption(option);
    }
}
