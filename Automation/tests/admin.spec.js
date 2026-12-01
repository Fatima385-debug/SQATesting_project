const { test, expect } = require('../fixtures/testFixtures');
const { invalid } = require('../test-data/testData');
test('TC_10_Admin_Page_Opens - admin route opens', async ({ page, adminPage }) => {
  await adminPage.open();
  await expect(page.locator('body')).toContainText(/admin|login|username|password/i);
});
test('TC_20_Admin_Invalid_Login - invalid credentials are rejected', async ({ page, adminPage }) => {
  await adminPage.open();
await adminPage.login('wrong_user', 'wrong_pass');
await expect(adminPage.passwordField()).toBeVisible();   // still on login form
const errorMsg = page.locator('.alert, [role="alert"]')
  .or(page.getByText(/invalid|incorrect|wrong|bad credentials/i))
  .first();
await expect(errorMsg).toBeVisible({ timeout: 5000 });
});
