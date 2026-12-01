const { BasePage } = require('./BasePage');
class RoomsPage extends BasePage {
  async openSection() { await this.clickNav('Rooms'); }
  roomCard(name) {
    return this.page.locator('.room').filter({ hasText: new RegExp(name, 'i') }).first()
      .or(this.page.locator('.card').filter({ hasText: new RegExp(name, 'i') }).first());
  }
}
module.exports = { RoomsPage };
