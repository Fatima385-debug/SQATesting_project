
class BasePage {
  constructor(page) {
    this.page = page;
  }

  async gotoHome() {
    await this.page.goto('/');
    await this.page.waitForLoadState('domcontentloaded');
  }

  async clickNav(label) {
    const link = this.page.locator('a').filter({
      hasText: new RegExp(`^\\s*${label}\\s*$`, 'i')
    }).first();

    await link.waitFor({
      state: 'visible',
      timeout: 10000
    });

    await link.click();
  }

  async fillByLabel(label, value) {
    const knownFields = {
      name: '#name',
      email: '#email',
      phone: '#phone',
      subject: '#subject',
      message: '#description',
      description: '#description'
    };

    const selector = knownFields[label.toLowerCase()];

    if (selector) {
      const field = this.page.locator(selector);
      await field.waitFor({ state: 'visible' });
      await field.fill(value);
      return;
    }

    const field = this.page.getByLabel(
      new RegExp(label, 'i')
    ).first();

    await field.waitFor({ state: 'visible' });
    await field.fill(value);
  }

  async clickButton(name) {
    const button = this.page.getByRole('button', {
      name: new RegExp(name, 'i')
    }).first();

    await button.waitFor({ state: 'visible' });
    await button.click();
  }

  async section(name) {
    return this.page.getByRole('heading', {
      name: new RegExp(name, 'i')
    }).first();
  }
}

module.exports = { BasePage };
