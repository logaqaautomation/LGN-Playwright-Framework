import { BasePage } from './BasePage.js';

/**
 * DashboardPage represents the main dashboard after successful login
 */
export class DashboardPage extends BasePage {
  constructor(page) {
    super(page);
    // Common selectors
    this.welcomeMessage = 'h1, h2, .welcome, [data-testid="welcome"]';
    this.logoutButton = 'button:has-text("Logout"), button:has-text("Sign Out"), a:has-text("Logout")';
    this.userProfileMenu = '[data-testid="user-menu"], .user-profile, .navbar-user';
    this.navigation = 'nav, .navbar, [role="navigation"]';
  }

  /**
   * Check if dashboard is displayed
   */
  async isDashboardDisplayed() {
    return this.isElementVisible(this.welcomeMessage);
  }

  /**
   * Get welcome message
   */
  async getWelcomeMessage() {
    if (await this.isElementVisible(this.welcomeMessage)) {
      return this.getText(this.welcomeMessage);
    }
    return null;
  }

  /**
   * Check if user is logged in
   */
  async isUserLoggedIn() {
    return this.isDashboardDisplayed();
  }

  /**
   * Click logout button
   */
  async logout() {
    await this.click(this.logoutButton);
    await this.waitForPageLoad();
  }

  /**
   * Wait for dashboard to load
   */
  async waitForDashboard() {
    await this.waitForElement(this.welcomeMessage);
  }

  /**
   * Get page title
   */
  async getPageTitle() {
    return this.getTitle();
  }

  /**
   * Check if navigation is visible
   */
  async isNavigationVisible() {
    return this.isElementVisible(this.navigation);
  }
}
