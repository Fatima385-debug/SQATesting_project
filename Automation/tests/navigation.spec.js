const { test, expect } = require('../fixtures/testFixtures');
test('TC_01_Homepage_Loads - homepage loads', async ({ page, homePage }) => {
  await homePage.open();
  await expect(page).toHaveTitle(/shady|meadows|restful|book/i);
  await expect(page.getByText(/Welcome to Shady Meadows B&B/i)).toBeVisible();
});
test('TC_02_Navigation_Links - main navigation is available', async ({ homePage }) => {
  await homePage.open();
  await homePage.expectMainNavigation();
});
