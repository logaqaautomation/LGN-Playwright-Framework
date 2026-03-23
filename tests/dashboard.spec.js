import { test, expect } from './fixtures.js';

test.describe('Dashboard Tests', () => {
  test('should display dashboard after successful login', async ({ authenticatedPage, dashboardPage }) => {
    expect(await dashboardPage.isDashboardDisplayed()).toBeTruthy();
  });

  test('should verify user is logged in', async ({ authenticatedPage, dashboardPage }) => {
    expect(await dashboardPage.isUserLoggedIn()).toBeTruthy();
  });

  test('should display welcome message', async ({ authenticatedPage, dashboardPage }) => {
    const welcomeMessage = await dashboardPage.getWelcomeMessage();
    expect(welcomeMessage).not.toBeNull();
    expect(welcomeMessage?.length).toBeGreaterThan(0);
  });

  test('should have navigation visible', async ({ authenticatedPage, dashboardPage }) => {
    expect(await dashboardPage.isNavigationVisible()).toBeTruthy();
  });

  test('should be able to logout', async ({ authenticatedPage, dashboardPage, loginPage }) => {
    await dashboardPage.logout();
    expect(await loginPage.isLoginPageDisplayed()).toBeTruthy();
  });
});
