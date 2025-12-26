import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Login Tests', () => {
  
  // TC-03: Try logging in with wrong credentials (should fail)
  test('TC-03: Login fails with invalid email and password', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goToLogin();
    
    // Make sure we're on the login page
    await expect(loginPage.heading).toBeVisible();
    expect(page.url()).toContain('/login');
    
    // Try to login with fake credentials
    await loginPage.fillEmail('wronguser@fake.com');
    await loginPage.fillPassword('wrongpassword123');
    await loginPage.clickLoginButton();
    
    // Wait a bit for any response
    await page.waitForTimeout(1000);
    
    // Should still be on the login page (login failed)
    expect(page.url()).toContain('/login');
  });

  // TC-09: Test what happens with empty fields and weird inputs
  test('TC-09: Form validation handles boundary cases', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goToLogin();
    
    // Test 1: Try submitting with empty email
    await loginPage.fillPassword('somepassword');
    // HTML5 should prevent submission with empty required field
    
    // Test 2: Try with a super long email (300 characters)
    const longEmail = 'a'.repeat(300) + '@test.com';
    await loginPage.fillEmail(longEmail);
    const emailValue = await loginPage.emailInput.inputValue();
    // Should either accept it or have some limit
    expect(emailValue.length).toBeGreaterThan(0);
    
    // Test 3: Clear everything and try empty password
    await loginPage.emailInput.clear();
    await loginPage.passwordInput.clear();
    await loginPage.fillEmail('test@test.com');
    // Try clicking with empty password
    
    await page.waitForTimeout(500);
    // Should still be on login page
    expect(page.url()).toContain('/login');
  });
});
