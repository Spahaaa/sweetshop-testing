import { test, expect } from '@playwright/test';
import { SweetsPage } from '../pages/SweetsPage';
import { BasePage } from '../pages/BasePage';

test.describe('Shopping Basket Tests', () => {
  
  // TC-06: Adding products should update the basket counter
  test('TC-06: Basket count updates when adding products', async ({ page }) => {
    const sweetsPage = new SweetsPage(page);
    const basePage = new BasePage(page);
    
    await sweetsPage.goToSweetsPage();
    
    // Check basket is empty at start
    let basketCount = await basePage.getBasketCount();
    expect(basketCount).toBe('0');
    
    // Add first product (Chocolate Cups)
    await sweetsPage.addProductByName('Chocolate Cups');
    await page.waitForTimeout(500); // Give it a sec to update
    
    // Basket should now show 1
    basketCount = await basePage.getBasketCount();
    expect(basketCount).toBe('1');
    
    // Add another product (Sherbert Straws)
    await sweetsPage.addProductByName('Sherbert Straws');
    await page.waitForTimeout(500);
    
    // Should be 2 now
    basketCount = await basePage.getBasketCount();
    expect(basketCount).toBe('2');
    
    // Click on basket to see the actual basket page
    await basePage.clickBasket();
    await page.waitForLoadState('networkidle');
    
    // Make sure we're on the basket page
    expect(page.url()).toContain('/basket');
  });
});
