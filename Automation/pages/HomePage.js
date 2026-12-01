const { BasePage } = require('./BasePage');
class HomePage extends BasePage {
  async open() { await this.gotoHome(); }
  async expectMainNavigation() {
    for (const label of ['Rooms','Booking','Amenities','Location','Contact','Admin']) {
      const locator = this.page.getByRole('link', { name: new RegExp(label, 'i') }).first();
      if (await locator.count()) await locator.waitFor({ state: 'visible' });
      else await this.page.getByText(new RegExp(`^${label}$`, 'i')).first().waitFor({ state: 'visible' });
    }
  }
  async goTo(section) { await this.clickNav(section); }
}
module.exports = { HomePage };
