const { BasePage } = require('./BasePage');

class BookingPage extends BasePage {
  async openSection() { await this.clickNav('Booking'); }

  async dateFields() {
    const inputs = this.page.locator('.react-datepicker__input-container input, input[type="date"]');
    await inputs.first().waitFor({ state: 'visible', timeout: 10000 });
    return inputs;
  }

  async setDates(checkIn, checkOut) {
    const inputs = await this.dateFields();
    if (await inputs.count() < 2) throw new Error('Expected check-in and check-out date inputs; inspect booking form.');
    await inputs.nth(0).fill(checkIn);
    await inputs.nth(1).fill(checkOut);
  }

  async checkAvailability() {
    await this.page.getByRole('button', { name: /check availability/i }).first().click();
  }
}
module.exports = { BookingPage };