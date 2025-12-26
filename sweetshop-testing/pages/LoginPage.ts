import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly heading: Locator;

  constructor(page: Page) {
    super(page);
    // From screenshot: "Email address" field with placeholder "you@example.com"
    this.emailInput = page.locator('input[type="email"], input[placeholder*="example.com"]');
    // From screenshot: "Password" field
    this.passwordInput = page.locator('input[type="password"]');
    // Blue "Login" button in screenshot
    this.loginButton = page.locator('button:has-text("Login")');
    this.heading = page.locator('h1, h2').filter({ hasText: 'Login' });
  }

  async goToLogin() {
    await this.goto('/login');
  }

  async fillEmail(email: string) {
    await this.emailInput.fill(email);
  }

  async fillPassword(password: string) {
    await this.passwordInput.fill(password);
  }

  async clickLoginButton() {
    await this.loginButton.click();
  }

  async login(email: string, password: string) {
    await this.fillEmail(email);
    await this.fillPassword(password);
    await this.clickLoginButton();
  }
}
