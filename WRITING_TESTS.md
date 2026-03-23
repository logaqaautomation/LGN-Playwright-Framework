# Writing Tests Guide

This guide explains how to write tests for the Loga Insurance Application using this Playwright framework.

## Test File Structure

Each test file should follow this pattern:

```javascript
import { test, expect } from './fixtures.js';
import { validCredentials } from '../utils/testData.js';

test.describe('Feature Name', () => {
  test('should do something specific', async ({ loginPage }) => {
    // Test implementation
  });
});
```

## Basic Test Template

```javascript
import { test, expect } from './fixtures';

test.describe('My Feature Tests', () => {
  test('should verify specific functionality', async ({ page, loginPage }) => {
    // 1. Arrange - Setup test data and initial state
    const testData = 'some value';

    // 2. Act - Perform the action being tested
    await loginPage.navigateToLoginPage();
    await loginPage.login('username', 'password');

    // 3. Assert - Verify the expected outcome
    expect(page.url()).toContain('dashboard');
  });
});
```

## Available Fixtures

### `page`
The Playwright Page object for low-level interactions.

```javascript
test('example', async ({ page }) => {
  await page.goto('/');
  const title = await page.title();
  expect(title).toBe('Expected Title');
});
```

### `loginPage`
LoginPage object for login-related interactions.

```javascript
test('login test', async ({ loginPage }) => {
  await loginPage.navigateToLoginPage();
  await loginPage.login('user', 'pass');
});
```

### `dashboardPage`
DashboardPage object for dashboard interactions.

```javascript
test('dashboard test', async ({ dashboardPage }) => {
  expect(await dashboardPage.isDashboardDisplayed()).toBeTruthy();
});
```

### `authenticatedPage`
Pre-authenticated page - user is already logged in.

```javascript
test('authenticated action', async ({ authenticatedPage, dashboardPage }) => {
  // User is already logged in at this point
  expect(await dashboardPage.isUserLoggedIn()).toBeTruthy();
});
```

## Common Testing Patterns

### Testing Form Submission

```javascript
test('should submit form with valid data', async ({ page, loginPage }) => {
  await loginPage.navigateToLoginPage();

  // Fill form
  await loginPage.fillField('input[name="username"]', 'testuser');
  await loginPage.fillField('input[name="password"]', 'password123');

  // Submit
  await loginPage.click('button[type="submit"]');

  // Verify result
  await page.waitForURL('**/dashboard');
  expect(page.url()).toContain('dashboard');
});
```

### Testing Error Messages

```javascript
test('should display error for invalid input', async ({ loginPage }) => {
  await loginPage.navigateToLoginPage();
  await loginPage.login('invalid', 'credentials');

  // Check error message
  const error = await loginPage.getErrorMessage();
  expect(error).toContain('Invalid');
});
```

### Testing Navigation

```javascript
test('should navigate between pages', async ({ authenticatedPage }) => {
  // Click menu item
  await authenticatedPage.click('a:has-text("Policies")');

  // Verify navigation
  await authenticatedPage.waitForURL('**/policies');
  expect(authenticatedPage.url()).toContain('/policies');
});
```

### Testing Page Elements

```javascript
test('should verify page elements', async ({ dashboardPage }) => {
  // Check visibility
  expect(await dashboardPage.isNavigationVisible()).toBeTruthy();

  // Get text content
  const welcome = await dashboardPage.getWelcomeMessage();
  expect(welcome).toBeDefined();

  // Verify title
  const title = await dashboardPage.getPageTitle();
  expect(title.length).toBeGreaterThan(0);
});
```

## Writing Assertions

### String Assertions

```javascript
expect(value).toBe('exact string');
expect(value).toContain('substring');
expect(value).toMatch(/regex/);
expect(value).toStartWith('prefix');
expect(value).toEndWith('suffix');
```

### Truthiness Assertions

```javascript
expect(value).toBeTruthy();
expect(value).toBeFalsy();
expect(value).toBeNull();
expect(value).toBeDefined();
```

### Number Assertions

```javascript
expect(value).toBe(5);
expect(value).toBeGreaterThan(4);
expect(value).toBeLessThan(6);
expect(value).toBeGreaterThanOrEqual(5);
```

### Array/Object Assertions

```javascript
expect(array).toContain('item');
expect(array).toHaveLength(3);
expect(obj).toHaveProperty('key');
```

## Advanced Testing Scenarios

### Testing with Multiple Users

```javascript
test('should work for different user roles', async ({ page }) => {
  const users = [
    { username: 'admin', password: 'admin123' },
    { username: 'user', password: 'user123' },
  ];

  for (const user of users) {
    await page.goto('/');
    // Login and test
    await page.fill('input[name="username"]', user.username);
    await page.fill('input[name="password"]', user.password);
    await page.click('button[type="submit"]');

    // Verify access
    expect(await page.isVisible('.dashboard')).toBeTruthy();

    // Logout
    await page.click('button:has-text("Logout")');
  }
});
```

### Testing with Data Parameters

```javascript
const testCases = [
  { input: 'value1', expectedOutput: 'output1' },
  { input: 'value2', expectedOutput: 'output2' },
];

for (const testCase of testCases) {
  test(`should handle ${testCase.input}`, async ({ page }) => {
    // Use testCase.input and testCase.expectedOutput
  });
}
```

### Testing File Upload (if applicable)

```javascript
test('should upload file', async ({ authenticatedPage }) => {
  await authenticatedPage.setInputFiles('input[type="file"]', 'path/to/file.pdf');
  await authenticatedPage.click('button:has-text("Upload")');

  expect(await authenticatedPage.isVisible('.success-message')).toBeTruthy();
});
```

### Testing Dynamic Content

```javascript
test('should wait for dynamic content', async ({ authenticatedPage }) => {
  // Wait for element to appear
  await authenticatedPage.waitForSelector('.dynamic-content', {
    timeout: 10000,
  });

  // Verify content
  const content = await authenticatedPage.textContent('.dynamic-content');
  expect(content).toBeDefined();
});
```

## Creating Custom Page Objects

If you need to test new features or pages, create a new page object:

```javascript
import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class PoliciesPage extends BasePage {
  // Private selectors
  private readonly policyTable = '.policies-table';
  private readonly addPolicyButton = 'button:has-text("Add")';

  constructor(page: Page) {
    super(page);
  }

  async navigateToPolicies() {
    await this.goto('/policies');
  }

  async clickAddPolicy() {
    await this.click(this.addPolicyButton);
  }

  async getPolicyCount() {
    const rows = await this.page.locator('tbody tr').count();
    return rows;
  }
}
```

Then export it from `pages/index.js` and update the fixtures to use it:

```javascript
export const test = base.extend<TestFixtures>({
  policiesPage: async ({ page }, use) => {
    const policiesPage = new PoliciesPage(page);
    await use(policiesPage);
  },
});
```

## Test Organization Best Practices

1. **One assertion focus per test**: Each test should verify one specific behavior
2. **Descriptive test names**: Use `should...` format
3. **Group related tests**: Use `test.describe()` blocks
4. **Use fixtures**: Leverage the fixture system for setup/teardown
5. **Test data in utils**: Keep test data in `utils/testData.js`
6. **Clean page objects**: Keep selectors and methods in page objects
7. **Meaningful messages**: Add comments for complex test logic

## Running Specific Tests

```bash
# Run tests in a specific file
npx playwright test login.spec.ts

# Run tests matching a pattern
npx playwright test --grep "login"

# Run tests in a specific project (browser)
npx playwright test --project=chromium

# Run tests with debugging
npx playwright test --debug

# Run a single test
npx playwright test login.spec.ts:10
```

## Debugging Tests

### Using Page Inspector

```bash
npm run test:debug
```

### Adding debug statements

```javascript
test('debug example', async ({ page }) => {
  await page.pause(); // Debugger stops here
  // Then use the panel to inspect and debug
});
```

### Taking screenshots

```javascript
test('screenshot example', async ({ page }) => {
  await page.screenshot({ path: 'debug.png' });
});
```

## Performance Tips

1. Use `authenticatedPage` fixture to skip login for authenticated tests
2. Group tests logically to share setup
3. Use parallel execution for independent tests
4. Minimize waiting - use specific waits instead of sleep
5. Clean up resources in test finish hooks

## Troubleshooting

### Test keeps timing out
- Increase timeout in `playwright.config.ts`
- Add explicit wait for specific elements
- Check if selectors are correct

### Element not found
- Use `npm run codegen` to verify selectors
- Add waits for elements that load dynamically
- Check if element is really visible

### Flaky tests
- Add explicit waits instead of implicit ones
- Wait for specific conditions before assertions
- Use `waitForNavigation()` after actions that change pages

## Example Complete Test File

```javascript
import { test, expect } from './fixtures';
import { validCredentials, invalidCredentials } from '../utils/testData';

test.describe('Insurance Policy Management', () => {
  test.beforeEach(async ({ authenticatedPage }) => {
    // Setup before each test
    await authenticatedPage.goto('/policies');
  });

  test('should display policy list', async ({ page }) => {
    expect(await page.isVisible('.policy-list')).toBeTruthy();
  });

  test('should add new policy', async ({ page }) => {
    await page.click('button:has-text("Add Policy")');
    await page.fill('input[name="policyNumber"]', 'POL123456');
    await page.fill('input[name="coverage"]', '100000');
    await page.click('button:has-text("Save")');

    expect(await page.isVisible('.success-message')).toBeTruthy();
  });

  test('should validate required fields', async ({ page }) => {
    await page.click('button:has-text("Add Policy")');
    await page.click('button:has-text("Save")');

    expect(await page.isVisible('.error-message')).toBeTruthy();
  });
});
```

## Resources

- [Playwright API Documentation](https://playwright.dev/docs/api/class-page)
- [Assertions Reference](https://playwright.dev/docs/test-assertions)
- [Selectors Guide](https://playwright.dev/docs/selectors)
- [Best Practices](https://playwright.dev/docs/best-practices)
