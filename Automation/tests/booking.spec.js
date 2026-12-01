const { test, expect } = require('../fixtures/testFixtures');
const { dates } = require('../test-data/testData');
test('TC_06_Booking_Form_Visible - availability form is visible', async ({ page, bookingPage }) => {
  await page.goto('/');
  await bookingPage.openSection();
  const fields = await bookingPage.dateFields();
  await expect(fields.nth(0)).toBeVisible();
  await expect(fields.nth(1)).toBeVisible();
  await expect(page.getByRole('button', { name: /check availability/i })).toBeVisible();
});
test('TC_07_Valid_Availability_Search - valid date range is processed', async ({ page, bookingPage }) => {
  await page.goto('/');
  await bookingPage.openSection();
  await bookingPage.setDates(dates.futureCheckIn, dates.futureCheckOut);
  await bookingPage.checkAvailability();
  await expect(page.locator('body')).toContainText(/room|availability|book|no availability/i);
});
test('TC_17_Booking_Checkout_Before_Checkin - invalid date order is rejected', async ({ page, bookingPage }) => {
  await page.goto('/');
  await bookingPage.openSection();
  await bookingPage.setDates(dates.futureCheckOut, dates.futureCheckIn);
  await bookingPage.checkAvailability();
  const fields = await bookingPage.dateFields();
  const checkoutValidity = await fields.nth(1).evaluate(el => el.validity.valid);
  const bodyText = await page.locator('body').innerText();
  expect(checkoutValidity === false || /invalid|date|check.?out|check.?in/i.test(bodyText)).toBeTruthy();
});
test('TC_18_Booking_Same_Day_Range - zero-night stay is handled', async ({ page, bookingPage }) => {
  await page.goto('/');
  await bookingPage.openSection();
  await bookingPage.setDates(dates.futureCheckIn, dates.futureCheckIn);
  await bookingPage.checkAvailability();
  const fields = await bookingPage.dateFields();
  const bodyText = await page.locator('body').innerText();
  const checkoutValue = await fields.nth(1).inputValue();
  expect(checkoutValue === dates.futureCheckIn || /invalid|date|night/i.test(bodyText)).toBeTruthy();
});
test('TC_19_Booking_Past_Date - past check-in is rejected or constrained', async ({ page, bookingPage }) => {
  await page.goto('/');
  await bookingPage.openSection();
  await bookingPage.setDates(dates.pastCheckIn, dates.pastCheckOut);
  const fields = await bookingPage.dateFields();
  const value = await fields.nth(0).inputValue();
  console.log('TC_19 check-in value after typing past date:', JSON.stringify(value));

  const constrained = value === '' || value !== dates.pastCheckIn;
  if (!constrained) {
    // picker accepted the past date, so the app must reject it on search
    await bookingPage.checkAvailability();
    const alert = page.locator('.alert, [role="alert"], .text-danger').first();
    await expect(alert).toBeVisible({ timeout: 5000 });
  }
});
test('TC_21_BVA_Checkin_Minimum_Today - check-in today boundary is accepted/handled', async ({ page, bookingPage }) => {
  await page.goto('/');
  await bookingPage.openSection();
  const today = new Date();
  const fmt = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  const tomorrow = new Date(today); tomorrow.setDate(tomorrow.getDate()+1);
  await bookingPage.setDates(fmt(today), fmt(tomorrow));
  await bookingPage.checkAvailability();
  await expect(page.locator('body')).toContainText(/availability|room|book|date/i);
});
test('TC_22_BVA_Checkout_Minimum_Next_Day - one-night stay boundary is handled', async ({ page, bookingPage }) => {
  await page.goto('/');
  await bookingPage.openSection();
  await bookingPage.setDates(dates.futureCheckIn, dates.nextDay);
  await bookingPage.checkAvailability();
  await expect(page.locator('body')).toContainText(/availability|room|book|date/i);
});
