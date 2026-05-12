import { test, expect } from '@playwright/test';

test('completes full personal loan flow', async ({ page }) => {
  test.setTimeout(120000);
  await page.goto('/');

  // Step 1: Loan Type
  await page.getByText('Personal', { exact: true }).click();
  await page.getByText('Next Step').click();

  // Step 2: Personal Details
  await page.fill('input[name="personalDetails.firstName"]', 'John');
  await page.fill('input[name="personalDetails.lastName"]', 'Doe');
  await page.fill('input[name="personalDetails.email"]', 'john.doe@example.com');
  await page.fill('input[name="personalDetails.phone"]', '9876543210');
  await page.fill('input[name="personalDetails.dob"]', '1990-01-01');
  await page.getByText('Next Step').click();

  // Step 3: Address
  await page.fill('input[name="address.addressLine1"]', '123 Tech Park');
  await page.fill('input[name="address.city"]', 'Bangalore');
  await page.fill('input[name="address.state"]', 'Karnataka');
  await page.fill('input[name="address.zipCode"]', '560001');
  await page.getByText('Next Step').click();

  // Step 4: ID Verification
  await page.fill('input[name="idVerification.panNumber"]', 'ABCDE1234F');
  await page.fill('input[name="idVerification.aadhaarNumber"]', '123456789012');

  const verifyBtn = page.getByText('Verify Credentials');
  await verifyBtn.click();
  await page.waitForTimeout(3000);
  await page.getByText('Next Step').click();

  // Step 5: Employment
  await page.fill('input[name="employment.employerName"]', 'Tech Corp');
  await page.fill('input[name="employment.monthlyIncome"]', '75000');
  await page.fill('input[name="employment.yearsInJob"]', '5');
  await page.getByText('Next Step').click();

  // Step 6: Financials
  await page.fill('input[name="financials.accountNumber"]', '1234567890');
  await page.fill('input[name="financials.ifscCode"]', 'HDFC0001234');
  await page.getByText('Next Step').click();

  // Step 7: Documents
  const fakeFile = {
    name: 'test.png',
    mimeType: 'image/png',
    buffer: Buffer.from('fake-image-content'),
  };
  const inputs = page.locator('input[type="file"]');
  await inputs.nth(0).setInputFiles(fakeFile);
  await page.waitForTimeout(1000);
  await inputs.nth(1).setInputFiles(fakeFile);
  await page.waitForTimeout(1000);
  await inputs.nth(2).setInputFiles(fakeFile);
  await page.waitForTimeout(1000);
  await page.getByText('Next Step').click();

  // Step 8: Customization
  await page.getByText('Next Step').click();

  // Step 9: Signature
  await page.locator('canvas').click();
  await page.getByText('Next Step').click();

  // Step 10: Summary
  await expect(page.getByText('Final Summary')).toBeVisible({ timeout: 15000 });
  await page.getByText('Final Submission').click();

  // Success
  await expect(page.getByText('Application Vaulted!')).toBeVisible({ timeout: 15000 });
});
