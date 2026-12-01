const { BasePage } = require('./BasePage');

class AdminPage extends BasePage {
  usernameField() { return this.page.locator('#username, input[name="username"]').first(); }
  passwordField() { return this.page.locator('#password, input[type="password"]').first(); }
  loginButton()   { return this.page.locator('#doLogin, button:has-text("Login")').first(); }

  async open() {
    await this.page.goto('/admin');
    await this.usernameField().waitFor({ state: 'visible', timeout: 15000 });
  }

  async login(username, password) {
    await this.usernameField().fill(username);
    await this.passwordField().fill(password);
    await this.loginButton().click();
  }
}
module.exports = { AdminPage };