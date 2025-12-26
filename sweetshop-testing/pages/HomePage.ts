import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  readonly welcomeHeading: Locator;
  readonly browseButton: Locator;
  readonly popularSection: Locator;
  readonly productCards: Locator;
  readonly addToBasketButtons: Locator;

  constructor(page: Page) {
    super(page);
    this.welcomeHeading = page.locator('h1:has-text("Welcome to the sweet shop!")');
    this.browseButton = page.locator('a:has-text("Browse Sweets")');
    this.popularSection = page.locator('h2:has-text("Most popular")');
    this.productCards = page.locator('.card');
    this.addToBasketButtons = page.locator('button:has-text("Add to Basket")');
  }

  async goToHomePage() {
    await this.navigate('/');
  }

  async isWelcomeHeadingVisible(): Promise<boolean> {
    return await this.welcomeHeading.isVisible();
  }

  async clickBrowseSweets() {
    await this.browseButton.click();
  }

  async getProductCount(): Promise<number> {
    return await this.productCards.count();
  }

  async addFirstProductToBasket() {
    await this.addToBasketButtons.first().click();
  }

  async addProductToBasketByIndex(index: number) {
    await this.addToBasketButtons.nth(index).click();
  }

  async getProductName(index: number): Promise<string | null> {
    return await this.productCards.nth(index).locator('h4').textContent();
  }

  async getProductPrice(index: number): Promise<string | null> {
    return await this.productCards.nth(index).locator('p').last().textContent();
  }
}
