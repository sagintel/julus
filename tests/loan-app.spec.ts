import { test, expect } from '@playwright/test';

test.describe('Loan Application Form - Production Quality', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should navigate through a Personal Loan application', async ({ page }) => {
    await page.click('text=Personal Loan');
    await page.click('button:has-text("Continue")');

    await page.fill('input[name="personalDetails.firstName"]', 'Alice');
    await page.fill('input[name="personalDetails.lastName"]', 'Smith');
    await page.fill('input[name="personalDetails.email"]', 'alice@example.com');
    await page.fill('input[name="personalDetails.phone"]', '9876543210');
    await page.fill('input[type="date"]', '1990-01-01');
    await page.click('button:has-text("Continue")');

    await page.fill('input[placeholder="Search address..."]', '123 Tech Park');
    await page.click('text="123 Tech Park, Bangalore"');
    await page.click('button:has-text("Continue")');

    await page.fill('input[name="idVerification.panNumber"]', 'ABCDE1234F');
    await page.fill('input[name="idVerification.aadhaarNumber"]', '123456789012');
    await page.click('button:has-text("Verify Identity")');
    await expect(page.locator('text=Identity Verified')).toBeVisible({ timeout: 10000 });
    await page.click('button:has-text("Continue")');

    await page.fill('input[name="employment.employerName"]', 'Tech Corp');
    await page.fill('input[name="employment.monthlyIncome"]', '50000');
    await page.fill('input[name="employment.yearsInJob"]', '5');
    await page.click('button:has-text("Continue")');

    await page.fill('input[name="financials.accountNumber"]', '1234567890');
    await page.fill('input[name="financials.ifscCode"]', 'HDFC0001234');
    await page.click('button:has-text("Continue")');
    await page.click('button:has-text("Continue")'); // Step 7
    await page.click('button:has-text("Continue")'); // Step 8
    await page.locator('canvas').click();
    await page.click('button:has-text("Continue")'); // Step 9

    await expect(page.locator('text=Application Summary')).toBeVisible();
  });
});
