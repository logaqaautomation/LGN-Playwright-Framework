import { test as base, expect } from '@playwright/test';
import { LoginPage, DashboardPage } from '../pages/index.js';
import { testConfig, validCredentials } from '../utils/testData.js';

/**
 * Base test with page objects
 */
export const test = base.extend({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },

  dashboardPage: async ({ page }, use) => {
    const dashboardPage = new DashboardPage(page);
    await use(dashboardPage);
  },

  /**
   * Fixture that authenticates user before test run
   */
  authenticatedPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage();
    await loginPage.login(validCredentials.username, validCredentials.password);
    await page.waitForLoadState('networkidle');
    await use(page);
  },
});

export { expect };
