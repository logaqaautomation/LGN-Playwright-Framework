/**
 * BasePage is a base class for all page objects
 * It provides common functionality for interacting with web pages
 */
export class BasePage {
  constructor(page) {
    this.page = page;
  }

  /**
   * Navigate to a specific URL
   */
  async goto(url) {
    await this.page.goto(url);
  }

  /**
   * Wait for URL to contain specific text
   */
  async waitForURL(urlPart) {
    await this.page.waitForURL(new RegExp(urlPart));
  }

  /**
   * Get element by selector
   */
  async getElement(selector) {
    return this.page.locator(selector);
  }

  /**
   * Fill input field
   */
  async fillField(selector, value) {
    await this.page.fill(selector, value);
  }

  /**
   * Click element
   */
  async click(selector) {
    await this.page.click(selector);
  }

  /**
   * Wait for element visibility
   */
  async waitForElement(selector, timeout = 5000) {
    await this.page.waitForSelector(selector, { timeout });
  }

  /**
   * Get text from element
   */
  async getText(selector) {
    return this.page.textContent(selector);
  }

  /**
   * Check if element is visible
   */
  async isElementVisible(selector) {
    return this.page.isVisible(selector);
  }

  /**
   * Press key
   */
  async pressKey(key) {
    await this.page.press('body', key);
  }

  /**
   * Take screenshot
   */
  async takeScreenshot(name) {
    await this.page.screenshot({ path: `screenshots/${name}.png` });
  }

  /**
   * Wait for page load
   */
  async waitForPageLoad(timeout = 5000) {
    await this.page.waitForLoadState('networkidle', { timeout });
  }

  /**
   * Get page title
   */
  async getTitle() {
    return this.page.title();
  }
}
