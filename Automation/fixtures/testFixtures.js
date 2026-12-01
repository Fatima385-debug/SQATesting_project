const base = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');
const { RoomsPage } = require('../pages/RoomsPage');
const { BookingPage } = require('../pages/BookingPage');
const { ContactPage } = require('../pages/ContactPage');
const { AdminPage } = require('../pages/AdminPage');

exports.test = base.test.extend({
  homePage: async ({ page }, use) => use(new HomePage(page)),
  roomsPage: async ({ page }, use) => use(new RoomsPage(page)),
  bookingPage: async ({ page }, use) => use(new BookingPage(page)),
  contactPage: async ({ page }, use) => use(new ContactPage(page)),
  adminPage: async ({ page }, use) => use(new AdminPage(page))
});
exports.expect = base.expect;
