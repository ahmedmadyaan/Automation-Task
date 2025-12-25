import { Page } from '@playwright/test';

export class ProductsPage {
  constructor(private page: Page) {}

  async addFirstProductToCart() {
    await this.page.locator('button:has-text("Add to cart")').first().click();
  }

  async removeFirstProduct() {
    await this.page.locator('button:has-text("Remove")').first().click();
  }

  async getFirstProductName() {
    return this.page.locator('.inventory_item_name').first().textContent();
  }

  async getFirstProductPrice() {
    return this.page.locator('.inventory_item_price').first().textContent();
  }

  async openCart() {
    await this.page.click('.shopping_cart_link');
  }
}
