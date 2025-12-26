import { Page, Locator } from '@playwright/test';

export class BasePage {
  readonly page: Page;
  readonly logo: Locator;
  readonly sweetsLink: Locator;
  readonly aboutLink: Locator;
  readonly loginLink: Locator;
  readonly basketLink: Locator;

  constructor(page: Page) {
    this.page = page;
    // Based on the actual website navigation
    this.logo = page.locator('a:has-text("Sweet Shop")').first();
    this.sweetsLink = page.locator('a:has-text("Sweets")');
    this.aboutLink = page.locator('a:has-text("About")');
    this.loginLink = page.locator('a:has-text("Login")');
    this.basketLink = page.locator('a:has-text("Basket")');
  }

  async goto(path: string = '/') {
    await this.page.goto(path);
  }

  async clickSweets() {
    await this.sweetsLink.click();
  }

  async clickLogin() {
    await this.loginLink.click();
  }

  async clickBasket() {
    await this.basketLink.click();
  }

  async getBasketCount(): Promise<string> {
    // The basket shows "1 Basket" when there's 1 item
    const text = await this.basketLink.textContent();
    return text?.trim().split(' ')[0] || '0';
  }
}
