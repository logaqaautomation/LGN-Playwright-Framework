import { test, expect } from './fixtures.js';
import { validCredentials } from '../utils/testData.js';

test.describe('Smoke Tests - Critical Path', () => {
  test('should complete end-to-end login and logout flow', async ({
    page,
    loginPage,
    dashboardPage,
  }) => {
    // Navigate to login
    await loginPage.navigateToLoginPage();
    expect(await loginPage.isLoginPageDisplayed()).toBeTruthy();

    // Perform login
    await loginPage.login(validCredentials.username, validCredentials.password);

    // Verify dashboard is displayed
    await page.waitForLoadState('networkidle');
    expect(await dashboardPage.isDashboardDisplayed()).toBeTruthy();

    // Verify user is logged in
    expect(await dashboardPage.isUserLoggedIn()).toBeTruthy();

    // Perform logout
    await dashboardPage.logout();

    // Verify back at login page
    expect(await loginPage.isLoginPageDisplayed()).toBeTruthy();
  });

  test('should verify application availability', async ({ page }) => {
    const response = await page.goto('/');
    expect(response?.status()).toBeLessThan(400);
  });

  test('should verify page title is not empty', async ({
    authenticatedPage,
  }) => {
    const title = await authenticatedPage.title();
    expect(title).not.toBe('');
    expect(title.length).toBeGreaterThan(0);
  });
});
