# Quick Start Guide

## 1. Install Dependencies

```bash
npm install
```

This will install all required packages including Playwright and its browsers.

## 2. Configure Environment Variables

Create a `.env` file in the root directory with the following content:

```env
BASE_URL=https://loga-insurance-application.onrender.com
USERNAME=loga-automation
PASSWORD=test1234
ENVIRONMENT=production
HEADLESS=false
```

Or use the provided `.env.example` as a template:

```bash
cp .env.example .env
```

## 3. Verify Installation

Run this command to verify Playwright is installed:

```bash
npx playwright --version
```

## 4. Run Your First Test

Start with a simple test run:

```bash
npm test
```

To see the browser during execution:

```bash
npm run test:headed
```

## 5. View Test Results

After tests complete, view the HTML report:

```bash
npm run test:report
```

## 6. Debug Tests

Use the debug mode to step through tests:

```bash
npm run test:debug
```

Or use UI mode for an interactive experience:

```bash
npm run test:ui
```

## Common Commands

| Command | Purpose |
|---------|---------|
| `npm test` | Run all tests headless |
| `npm run test:ui` | Run tests in interactive UI mode |
| `npm run test:headed` | Run tests with visible browser |
| `npm run test:debug` | Run tests in debug mode |
| `npm run test:chrome` | Run tests in Chrome browser |
| `npm run codegen` | Generate test code from actions |
| `npm run test:report` | View HTML test report |

## Understanding Test Results

After running tests, you'll see:
- **Test Count**: Number of tests run
- **Pass/Fail**: Results for each test
- **Duration**: Time taken for tests
- **Artifacts**: Screenshots and videos for failed tests

## Next Steps

1. Explore the test files in `tests/` directory
2. Review page objects in `pages/` directory
3. Add new tests following the existing pattern
4. Customize selectors and interactions for your app
5. Integrate with CI/CD pipeline

## Troubleshooting

### Tests timeout
- Increase timeout values in `playwright.config.ts`
- Check if application is responsive

### Browser crashes
- Run: `npx playwright install`
- Check available disk space

### Selector not found
- Use `npm run codegen` to inspect elements
- Update selectors in page objects

## Resources

- [Playwright Documentation](https://playwright.dev/)
- [Best Practices](https://playwright.dev/docs/best-practices)
- [Debugging Guide](https://playwright.dev/docs/debug)
