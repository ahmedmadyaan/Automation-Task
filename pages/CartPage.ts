import { Page } from '@playwright/test';

export class CartPage {
  constructor(private page: Page) {}

  async removeItem() {
    await this.page.click('button:has-text("Remove")');
  }

  async getItemName() {
    return this.page.locator('.inventory_item_name').textContent();
  }

  async getItemPrice() {
    return this.page.locator('.inventory_item_price').textContent();
  }

  async goToCheckout() {
    await this.page.click('#checkout');
  }
}
