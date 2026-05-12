# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: loan-app.spec.ts >> completes full personal loan flow
- Location: tests/loan-app.spec.ts:3:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('Final Summary')
Expected: visible
Timeout: 15000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 15000ms
  - waiting for getByText('Final Summary')

```

# Page snapshot

```yaml
- generic [ref=e5]:
  - img [ref=e7]
  - generic [ref=e10]:
    - heading "Application Submitted!" [level=2] [ref=e11]
    - paragraph [ref=e12]: Your loan application has been successfully submitted and is currently being processed. Our representative will contact you within 24-48 hours.
    - generic [ref=e13]:
      - paragraph [ref=e14]: Application ID
      - paragraph [ref=e15]: LN-94EIVL00G
    - button "Back to Dashboard" [ref=e16]:
      - text: Back to Dashboard
      - img [ref=e17]
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  |
  3  | test('completes full personal loan flow', async ({ page }) => {
  4  |   test.setTimeout(120000);
  5  |   await page.goto('/');
  6  |
  7  |   // Step 1: Loan Type
  8  |   await page.getByText('Personal', { exact: true }).click();
  9  |   await page.getByText('Next Step').click();
  10 |
  11 |   // Step 2: Personal Details
  12 |   await page.fill('input[name="personalDetails.firstName"]', 'John');
  13 |   await page.fill('input[name="personalDetails.lastName"]', 'Doe');
  14 |   await page.fill('input[name="personalDetails.email"]', 'john.doe@example.com');
  15 |   await page.fill('input[name="personalDetails.phone"]', '9876543210');
  16 |   await page.fill('input[name="personalDetails.dob"]', '1990-01-01');
  17 |   await page.getByText('Next Step').click();
  18 |
  19 |   // Step 3: Address
  20 |   await page.fill('input[name="address.addressLine1"]', '123 Tech Park');
  21 |   await page.fill('input[name="address.city"]', 'Bangalore');
  22 |   await page.fill('input[name="address.state"]', 'Karnataka');
  23 |   await page.fill('input[name="address.zipCode"]', '560001');
  24 |   await page.getByText('Next Step').click();
  25 |
  26 |   // Step 4: ID Verification
  27 |   await page.fill('input[name="idVerification.panNumber"]', 'ABCDE1234F');
  28 |   await page.fill('input[name="idVerification.aadhaarNumber"]', '123456789012');
  29 |
  30 |   const verifyBtn = page.getByText('Verify Credentials');
  31 |   await verifyBtn.click();
  32 |   await page.waitForTimeout(3000);
  33 |   await page.getByText('Next Step').click();
  34 |
  35 |   // Step 5: Employment
  36 |   await page.fill('input[name="employment.employerName"]', 'Tech Corp');
  37 |   await page.fill('input[name="employment.monthlyIncome"]', '75000');
  38 |   await page.fill('input[name="employment.yearsInJob"]', '5');
  39 |   await page.getByText('Next Step').click();
  40 |
  41 |   // Step 6: Financials
  42 |   await page.fill('input[name="financials.accountNumber"]', '1234567890');
  43 |   await page.fill('input[name="financials.ifscCode"]', 'HDFC0001234');
  44 |   await page.getByText('Next Step').click();
  45 |
  46 |   // Step 7: Documents
  47 |   const fakeFile = {
  48 |     name: 'test.png',
  49 |     mimeType: 'image/png',
  50 |     buffer: Buffer.from('fake-image-content'),
  51 |   };
  52 |   const inputs = page.locator('input[type="file"]');
  53 |   await inputs.nth(0).setInputFiles(fakeFile);
  54 |   await page.waitForTimeout(1000);
  55 |   await inputs.nth(1).setInputFiles(fakeFile);
  56 |   await page.waitForTimeout(1000);
  57 |   await inputs.nth(2).setInputFiles(fakeFile);
  58 |   await page.waitForTimeout(1000);
  59 |   await page.getByText('Next Step').click();
  60 |
  61 |   // Step 8: Customization
  62 |   await page.getByText('Next Step').click();
  63 |
  64 |   // Step 9: Signature
  65 |   await page.locator('canvas').click();
  66 |   await page.getByText('Next Step').click();
  67 |
  68 |   // Step 10: Summary
> 69 |   await expect(page.getByText('Final Summary')).toBeVisible({ timeout: 15000 });
     |                                                 ^ Error: expect(locator).toBeVisible() failed
  70 |   await page.getByText('Final Submission').click();
  71 |
  72 |   // Success
  73 |   await expect(page.getByText('Application Vaulted!')).toBeVisible({ timeout: 15000 });
  74 | });
  75 |
```