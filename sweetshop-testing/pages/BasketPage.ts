import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class BasketPage extends BasePage {
  readonly heading: Locator;
  readonly basketSummary: Locator;
  readonly deleteItemLink: Locator;
  readonly totalPrice: Locator;
  readonly emptyBasketLink: Locator;
  readonly firstNameInput: Locator;
  readonly emailInput: Locator;
  readonly continueButton: Locator;

  constructor(page: Page) {
    super(page);
    // From screenshot: "Your Basket" heading
    this.heading = page.locator('h1, h2').filter({ hasText: 'Your Basket' });
    // The basket summary showing items
    this.basketSummary = page.locator('.basket, div').filter({ hasText: 'Your Basket' });
    // "Delete Item" link in blue
    this.deleteItemLink = page.locator('a:has-text("Delete Item")');
    // Total showing "£1.00" format
    this.totalPrice = page.locator('text=/Total.*£\\d+\\.\\d{2}/');
    // "Empty Basket" link at bottom
    this.emptyBasketLink = page.locator('a:has-text("Empty Basket")');
    
    // Billing form fields from screenshot
    this.firstNameInput = page.locator('input').filter({ has: page.locator('text=First name') });
    this.emailInput = page.locator('input[type="email"]').first();
    // Blue "Continue to checkout" button
    this.continueButton = page.locator('button:has-text("Continue to checkout")');
  }

  async goToBasket() {
    await this.goto('/basket');
  }

  async getItemCount(): Promise<number> {
    // Check if basket has items by looking for product names
    const items = await this.page.locator('text=/x \\d+/').count();
    return items;
  }

  async clickEmptyBasket() {
    await this.emptyBasketLink.click();
  }
}
