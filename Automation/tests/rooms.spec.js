const { test, expect } = require('../fixtures/testFixtures');
test('TC_03_Rooms_Section_Displays - room cards are displayed', async ({ page, roomsPage }) => {
  await page.goto('/');
  await roomsPage.openSection();
  for (const name of ['Single','Double','Suite']) {
    await expect(page.getByText(new RegExp(`^${name}$`, 'i')).first()).toBeVisible();
  }
});
test('TC_04_Single_Room_Details - Single room details are visible', async ({ page, roomsPage }) => {
  await page.goto('/');
  await roomsPage.openSection();
  const card = roomsPage.roomCard('Single');
  await expect(card).toBeVisible();
  await expect(card).toContainText(/TV|WiFi|Safe/i);
});
test('TC_05_Room_Prices_Visible - room prices are displayed', async ({ page, roomsPage }) => {
  await page.goto('/');
  await roomsPage.openSection();
  await expect(page.getByText(/£\s*\d+/).first()).toBeVisible();
});
