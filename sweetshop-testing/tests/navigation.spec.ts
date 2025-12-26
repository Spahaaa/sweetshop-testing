import { test, expect } from '@playwright/test';
import { BasePage } from '../pages/BasePage';
import { SweetsPage } from '../pages/SweetsPage';

test.describe('Navigation and Homepage Tests', () => {
  
  // TC-01: Check if homepage loads properly
  test('TC-01: Homepage loads with all important stuff visible', async ({ page }) => {
    const basePage = new BasePage(page);
    
    // Go to the main page
    await basePage.goto('/');
    
    // Make sure the page actually loaded
    await expect(page).toHaveTitle(/Sweet Shop/);
    
    // Check that all the navigation links are there
    await expect(basePage.sweetsLink).toBeVisible();
    await expect(basePage.aboutLink).toBeVisible();
    await expect(basePage.loginLink).toBeVisible();
    await expect(basePage.basketLink).toBeVisible();
    
    // Verify the basket starts at 0 items
    const basketCount = await basePage.getBasketCount();
    expect(basketCount).toBe('0');
    
    // Make sure there are actually products showing up
    const products = await page.locator('button:has-text("Add to Basket")').count();
    expect(products).toBeGreaterThan(0);
  });

  // TC-02: Test if clicking navigation links actually works
  test('TC-02: Navigation links go to the right pages', async ({ page }) => {
    const basePage = new BasePage(page);
    await basePage.goto('/');
    
    // Click on Sweets and check the URL changed
    await basePage.clickSweets();
    await page.waitForLoadState('networkidle');
    expect(page.url()).toContain('/sweets');
    
    // Go back home by clicking the logo
    await basePage.logo.click();
    await page.waitForLoadState('networkidle');
    
    // Try the Login link
    await basePage.clickLogin();
    await page.waitForLoadState('networkidle');
    expect(page.url()).toContain('/login');
    
    // And the basket link
    await basePage.goto('/');
    await basePage.clickBasket();
    await page.waitForLoadState('networkidle');
    expect(page.url()).toContain('/basket');
  });

  // TC-05: Check if product info displays correctly
  test('TC-05: Product cards show name, price, and button', async ({ page }) => {
    const sweetsPage = new SweetsPage(page);
    await sweetsPage.goToSweetsPage();
    
    // Wait for products to load
    await expect(sweetsPage.heading).toBeVisible();
    
    // Check that we can see "Chocolate Cups" product
    const chocolateCups = await sweetsPage.getProductCard('Chocolate Cups');
    await expect(chocolateCups).toBeVisible();
    
    // Make sure the price shows correctly (should be £1.00)
    const price = await sweetsPage.getProductPrice('Chocolate Cups');
    expect(price).toContain('£');
    expect(price).toMatch(/£\d+\.\d{2}/); // Format like £1.00
    
    // Check if Add to Basket button exists
    await expect(chocolateCups.locator('button:has-text("Add to Basket")')).toBeVisible();
  });
});
