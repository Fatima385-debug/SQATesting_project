const { BasePage } = require('./BasePage');

class ContactPage extends BasePage {
  async openSection() { await this.clickNav('Contact'); }

  nameField()    { return this.page.locator('#name, [data-testid="ContactName"]').first(); }
  emailField()   { return this.page.locator('#email, [data-testid="ContactEmail"]').first(); }
  phoneField()   { return this.page.locator('#phone, [data-testid="ContactPhone"]').first(); }
  subjectField() { return this.page.locator('#subject, [data-testid="ContactSubject"]').first(); }
  messageField() { return this.page.locator('#description, [data-testid="ContactDescription"], textarea').first(); }

  async fillContact(data) {
    await this.nameField().fill(data.name);
    await this.emailField().fill(data.email);
    await this.phoneField().fill(data.phone);
    await this.subjectField().fill(data.subject);
    await this.messageField().fill(data.message);
  }

  async submit() {
    const candidates = this.page.getByRole('button', { name: /submit|send|message/i });
    await candidates.last().click();
  }
}
module.exports = { ContactPage };