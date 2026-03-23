import { BasePage } from './BasePage.js';

/**
 * LoginPage represents the login page of the insurance application
 */
export class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    // Selectors
    this.usernameField = 'input[name="username"], input[type="text"]';
    this.passwordField = 'input[name="password"], input[type="password"]';
    this.loginButton = 'button:has-text("Login"), button[type="submit"]';
    this.errorMessage = '.error, .alert-danger, [role="alert"]';
    this.pageTitle = 'h1, h2';
  }

  /**
   * Navigate to login page
   */
  async navigateToLoginPage() {
    await this.goto('/');
    await this.waitForPageLoad();
  }

  /**
   * Perform login with provided credentials
   */
  async login(username, password) {
    await this.fillField(this.usernameField, username);
    await this.fillField(this.passwordField, password);
    await this.click(this.loginButton);
    await this.waitForPageLoad();
  }

  /**
   * Get login error message
   */
  async getErrorMessage() {
    if (await this.isElementVisible(this.errorMessage)) {
      return this.getText(this.errorMessage);
    }
    return null;
  }

  /**
   * Check if login page is displayed
   */
  async isLoginPageDisplayed() {
    return this.isElementVisible(this.usernameField);
  }

  /**
   * Check if error message is displayed
   */
  async isErrorMessageDisplayed() {
    return this.isElementVisible(this.errorMessage);
  }

  /**
   * Get page title
   */
  async getPageTitle() {
    return this.getText(this.pageTitle);
  }

  /**
   * Check if login button is enabled
   */
  async isLoginButtonEnabled() {
    const button = this.page.locator(this.loginButton);
    return button.isEnabled();
  }
}
