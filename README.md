# LGN Playwright Framework

A comprehensive Playwright automation framework for testing the Loga Insurance Application.

## Project Structure

```
├── pages/                 # Page Object Model classes
│   ├── BasePage.js       # Base page class with common methods
│   ├── LoginPage.js      # Login page object
│   ├── DashboardPage.js  # Dashboard page object
│   └── index.js          # Exports all pages
├── tests/                # Test specifications
│   ├── fixtures.js       # Playwright fixtures and configurations
│   ├── login.spec.js     # Login page tests
│   ├── dashboard.spec.js # Dashboard page tests
│   └── smoke.spec.js     # Smoke tests
├── utils/                # Utility functions and test data
│   └── testData.js       # Test credentials and configuration
├── scripts/              # Helper scripts
│   └── exploreApp.js     # App exploration tool
├── .env                  # Environment variables (not committed)
├── .env.example          # Example environment variables
├── playwright.config.js  # Playwright configuration
└── package.json          # Project dependencies
```

## Prerequisites

- Node.js 16 or higher
- npm or yarn

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd lgn-playwright-framework
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
# Edit .env with your credentials
```

## Configuration

The framework is configured through:

1. **Environment Variables** (`.env` file)
   - `BASE_URL`: The application URL
   - `USERNAME`: Test user username
   - `PASSWORD`: Test user password
   - `ENVIRONMENT`: Environment type (production, staging, etc.)
   - `HEADLESS`: Run in headless mode (true/false)

2. **Playwright Configuration** (`playwright.config.js`)
   - Browser configurations (Chrome, Firefox, Safari)
   - Retry and timeout settings
   - Reporter configurations
   - Screenshot and video capture settings

## Running Tests

### Run all tests
```bash
npm test
```

### Run tests in UI mode (interactive)
```bash
npm run test:ui
```

### Run tests in headed mode (visible browser)
```bash
npm run test:headed
```

### Run tests in debug mode
```bash
npm run test:debug
```

### Run tests in specific browser
```bash
npm run test:chrome
npm run test:firefox
npm run test:webkit
```

### Generate code with Codegen tool
```bash
npm run codegen
```

### View test report
```bash
npm run test:report
```

## Test Organization

### Login Tests (`login.spec.js`)
- Login page display verification
- Successful login with valid credentials
- Error handling for invalid credentials
- Validation field tests (empty fields)

### Dashboard Tests (`dashboard.spec.js`)
- Dashboard display after login
- User authentication verification
- Welcome message display
- Navigation visibility
- Logout functionality

## Page Objects

### BasePage
Base class providing common functionality:
- `goto()`: Navigate to a URL
- `fillField()`: Fill input fields
- `click()`: Click elements
- `getText()`: Get element text
- `isElementVisible()`: Check element visibility
- `waitForElement()`: Wait for element to appear
- `takeScreenshot()`: Capture screenshots

### LoginPage
Handles login page interactions:
- `navigateToLoginPage()`: Go to login page
- `login()`: Perform login
- `getErrorMessage()`: Get error messages
- `isLoginPageDisplayed()`: Check page display
- `isErrorMessageDisplayed()`: Check error visibility

### DashboardPage
Handles dashboard interactions:
- `isDashboardDisplayed()`: Check dashboard visibility
- `getWelcomeMessage()`: Get welcome message
- `isUserLoggedIn()`: Verify user is logged in
- `logout()`: Perform logout

## Fixtures

The framework provides custom fixtures for efficient test setup:

1. **loginPage**: Provides LoginPage object
2. **dashboardPage**: Provides DashboardPage object
3. **authenticatedPage**: Pre-authenticates user before test

### Using Fixtures

```javascript
test('my test', async ({ loginPage, authenticatedPage }) => {
  // loginPage is a LoginPage instance
  // authenticatedPage is already authenticated
});
```

## Test Reports

After running tests, reports are generated in:

- **HTML Report**: `./playwright-report/`
- **JSON Report**: `./test-results/results.json`
- **JUnit XML**: `./test-results/junit.xml`

View the HTML report:
```bash
npm run test:report
```

## Best Practices

1. **Use Page Objects**: Always use page objects instead of raw selectors in tests
2. **Wait for Elements**: Use `waitForElement()` before interacting with elements
3. **Meaningful Assertions**: Write clear, specific assertions
4. **Test Data**: Keep test data in `utils/testData.js`
5. **Screenshots**: Use `takeScreenshot()` for debugging
6. **Clean Code**: Keep tests focused and readable

## Extending the Framework

### Adding New Page Objects

1. Create a new file in `pages/` directory
2. Extend `BasePage` class
3. Add page-specific selectors and methods
4. Export from `pages/index.js`

Example:
```javascript
import { BasePage } from './BasePage.js';

export class NewPage extends BasePage {
  constructor(page) {
    super(page);
    this.selector = '.element';
  }
  
  async doSomething() {
    await this.click(this.selector);
  }
}
```

### Adding New Tests

1. Create a new `.spec.js` file in `tests/` directory
2. Use the custom test fixture from `fixtures.js`
3. Organize tests using `test.describe()` blocks

## Troubleshooting

### Tests timing out
- Increase timeout in `playwright.config.js`
- Check network connectivity to the application
- Verify selectors are correct

### Selectors not found
- Use Playwright Codegen to generate selectors: `npm run codegen`
- Check if elements have changed in the application
- Use more specific selectors in page objects

### Login failures
- Verify credentials in `.env` file
- Check if the application is up and running
- Verify network connectivity

## CI/CD Integration

The framework is ready for CI/CD pipeline integration:

1. Set environment variables in CI system
2. Run `npm install` to install dependencies
3. Run `npm test` to execute tests
4. Archive test reports and artifacts

Example GitHub Actions workflow is ready to be created on request.

## Contributing

When adding new tests or modifying existing ones:

1. Follow the existing page object pattern
2. Write meaningful test descriptions
3. Add comments for complex logic
4. Update this README with new test categories

## Support

For issues or questions:
1. Check the troubleshooting section
2. Review Playwright documentation: https://playwright.dev/
3. Check test logs in `test-results/` and `playwright-report/`

## License

ISC

## Authors

Automation QA Team
