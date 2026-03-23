import { test, expect } from './fixtures.js';
import { validCredentials, invalidCredentials } from '../utils/testData.js';

test.describe('Login Tests', () => {
  test('should display login page on initial load', async ({ loginPage }) => {
    await loginPage.navigateToLoginPage();
    expect(await loginPage.isLoginPageDisplayed()).toBeTruthy();
  });

  test('should successfully login with valid credentials', async ({ loginPage, page }) => {
    await loginPage.navigateToLoginPage();
    await loginPage.login(validCredentials.username, validCredentials.password);

    // After successful login, page should redirect away from login
    expect(page.url()).not.toContain('login');
  });

  test('should display error for invalid username', async ({ loginPage }) => {
    await loginPage.navigateToLoginPage();
    await loginPage.login(
      invalidCredentials.invalidUsername.username,
      invalidCredentials.invalidUsername.password
    );

    // Should stay on login page or show error
    expect(await loginPage.isErrorMessageDisplayed()).toBeTruthy();
  });

  test('should display error for invalid password', async ({ loginPage }) => {
    await loginPage.navigateToLoginPage();
    await loginPage.login(
      invalidCredentials.invalidPassword.username,
      invalidCredentials.invalidPassword.password
    );

    expect(await loginPage.isErrorMessageDisplayed()).toBeTruthy();
  });

  test('should display error for empty username', async ({ loginPage }) => {
    await loginPage.navigateToLoginPage();
    await loginPage.login(
      invalidCredentials.emptyUsername.username,
      invalidCredentials.emptyUsername.password
    );

    expect(await loginPage.isErrorMessageDisplayed()).toBeTruthy();
  });

  test('should display error for empty password', async ({ loginPage }) => {
    await loginPage.navigateToLoginPage();
    await loginPage.login(
      invalidCredentials.emptyPassword.username,
      invalidCredentials.emptyPassword.password
    );

    expect(await loginPage.isErrorMessageDisplayed()).toBeTruthy();
  });
});
