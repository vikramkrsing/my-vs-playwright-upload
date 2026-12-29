
import {test, expect, Locator, Page } from '@playwright/test';

export class DashboardPage {

    products: Locator;
    productsText: Locator;
    cart: Locator;
    orders: Locator;
    page: Page;

    constructor(page: Page) {

        this.page = page;

        this.products = page.locator(".card-body");
        this.productsText = page.locator(".card-body b");
        this.cart = page.locator("[routerlink*='cart']");
        this.orders = page.locator("button[routerlink*='myorders']");

    }

    async searchProductAddCart(productName: string) {

        // Wait until products are loaded on dashboard
        await expect(this.products.first()).toBeVisible({
            timeout: 15000
        });

        // Find the required product
        const productCard = this.products.filter({
            hasText: productName
        }).first();

        // Verify product is available
        await expect(productCard).toBeVisible();

        // Click Add To Cart button
        await productCard.getByRole('button', {
            name: /add to cart/i
        }).click();

        // Wait for success notification
        await expect(
            this.page.getByText('Product Added To Cart', {
                exact: false
            })
        ).toBeVisible();

    }

    async navigateToOrders() {

        await this.orders.click();

    }

    async navigateToCart() {

        await this.cart.click();

    }

}


module.exports = {DashboardPage};