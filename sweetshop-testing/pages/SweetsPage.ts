import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class SweetsPage extends BasePage {
  readonly heading: Locator;
  readonly subheading: Locator;
  readonly addToBasketButtons: Locator;

  constructor(page: Page) {
    super(page);
    // From screenshot: "Browse sweets" heading
    this.heading = page.locator('h1, h2').filter({ hasText: 'Browse sweets' });
    this.subheading = page.locator('text=Browse our delicious choice of retro sweets');
    // All "Add to Basket" buttons (green buttons in screenshot)
    this.addToBasketButtons = page.locator('button:has-text("Add to Basket")');
  }

  async goToSweetsPage() {
    await this.goto('/sweets');
  }

  async getProductCard(productName: string) {
    // Returns the card containing the product name
    return this.page.locator('.card, div').filter({ hasText: productName }).first();
  }

  async addProductByName(productName: string) {
    const card = await this.getProductCard(productName);
    await card.locator('button:has-text("Add to Basket")').click();
  }

  async getProductPrice(productName: string): Promise<string | null> {
    const card = await this.getProductCard(productName);
    // Price format from screenshot: £1.00
    const priceElement = card.locator('text=/£\\d+\\.\\d{2}/');
    return await priceElement.textContent();
  }
}
