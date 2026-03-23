# START HERE - Playwright Framework Setup Guide

Welcome to the Loga Insurance Application Playwright Automation Framework!

## ✅ What's Been Created

A complete, production-ready Playwright framework with:

### 📁 Project Structure
```
LGN-Playwright-Framework/
├── pages/                    # Page Object Model classes
│   ├── BasePage.js          # Base functionality for all pages
│   ├── LoginPage.js         # Login page interactions
│   ├── DashboardPage.js     # Dashboard after login
│   └── index.js             # Exports all pages
├── tests/                    # Test specifications
│   ├── fixtures.js          # Custom test fixtures & setup
│   ├── login.spec.js        # Login scenario tests
│   ├── dashboard.spec.js    # Dashboard feature tests
│   └── smoke.spec.js        # Critical path tests
├── utils/                    # Utilities & test data
│   └── testData.js          # Credentials and test data
├── scripts/                  # Helper scripts
│   └── exploreApp.js        # App exploration tool
├── .github/workflows/        # CI/CD configuration
│   └── playwright.yml       # GitHub Actions workflow
├── playwright.config.js     # Playwright configuration
├── tsconfig.json            # JavaScript settings
├── package.json             # Dependencies & scripts
├── .env                     # Environment variables (with credentials)
└── README.md                # Complete documentation
```

## 🚀 Quick Start (3 Steps)

### Step 1: Install Dependencies ✓ (Already Done)
```bash
npm install
```

### Step 2: Run Your First Test
```bash
npm test
```

### Step 3: View Results
```bash
npm run test:report
```

## 🔐 Credentials Already Configured

The `.env` file has been set up with:
- **Username**: loga-automation
- **Password**: test1234
- **Base URL**: https://loga-insurance-application.onrender.com

⚠️ **Security Note**: The `.env` file is in `.gitignore` and won't be committed to git.

## 📚 Available Commands

| Command | Purpose |
|---------|---------|
| `npm test` | Run all tests in headless mode |
| `npm run test:headed` | Run tests with visible browser |
| `npm run test:ui` | Interactive test UI mode (recommended!) |
| `npm run test:debug` | Debug tests step-by-step |
| `npm run codegen` | Generate test selectors from app |
| `npm run test:chrome` | Run tests in Chrome only |
| `npm run test:firefox` | Run tests in Firefox only |
| `npm run test:webkit` | Run tests in Safari only |
| `npm run test:report` | View HTML test results |

## 🎯 Next Steps

### Option 1: Explore the App Interactively (Recommended First)
```bash
npm run test:ui
```
This opens an interactive UI showing tests, allows you to inspect elements, and helps you understand the app structure.

### Option 2: Generate Test Selectors
```bash
npm run codegen
```
This launches the app in a browser where you can click elements and Playwright will record selector code.

### Option 3: Review Existing Tests
Open these files to see working examples:
- [Login Tests](tests/login.spec.js) - Basic authentication tests
- [Dashboard Tests](tests/dashboard.spec.js) - Authenticated user tests
- [Smoke Tests](tests/smoke.spec.js) - Critical path tests

## 📖 Documentation

### For Getting Started
- **[QUICKSTART.md](QUICKSTART.md)** - Installation and basic commands

### For Writing Tests
- **[WRITING_TESTS.md](WRITING_TESTS.md)** - Comprehensive testing guide with examples

### For Complete Details
- **[README.md](README.md)** - Full documentation and architecture

## 🔍 Understanding the Framework

### Page Object Model (POM)
Tests use page objects for cleaner, more maintainable code:

```typescript
// Instead of: page.fill('input[name="username"]', 'test');
// We use:     loginPage.login('test', 'password');
```

### Test Fixtures
Pre-configured fixtures handle setup/teardown:

```typescript
test('my test', async ({ authenticatedPage }) => {
  // User is automatically logged in!
});
```

### Test Data
Keep test data organized in `utils/testData.js`:

```typescript
import { validCredentials, invalidCredentials } from '../utils/testData';
```

## 🧪 First Test Run Checklist

- [ ] Run `npm test` to verify everything works
- [ ] View results with `npm run test:report`
- [ ] Try `npm run test:ui` for interactive mode
- [ ] Review existing tests in `tests/` folder
- [ ] Check page objects in `pages/` folder
- [ ] Run `npm run codegen` to explore the app

## 🎓 Learning Path

1. **Day 1**: Get comfortable
   - Run existing tests
   - View reports
   - Explore with codegen and test:ui

2. **Day 2**: Write simple tests
   - Add tests to existing test files
   - Modify page objects
   - Review WRITING_TESTS.md for patterns

3. **Day 3**: Extend framework
   - Create new page objects for app features
   - Write comprehensive test scenarios
   - Add custom fixtures as needed

## 🐛 Troubleshooting

### Tests won't run?
```bash
# Verify installation
npx playwright --version

# Reinstall if needed
npm install
```

### Can't find selectors?
```bash
# Use codegen to inspect app
npm run codegen
```

### Need to debug a test?
```bash
# Use debug mode
npm run test:debug

# Or add pause in test
await page.pause();
```

## 🔧 Configuration Files Explained

| File | Purpose |
|------|---------|
| `playwright.config.js` | Test timeouts, retries, reporters |
| `tsconfig.json` | JavaScript compilation settings |
| `.env` | Credentials and environment config |
| `package.json` | Dependencies and npm scripts |
| `.prettierrc` | Code formatting rules |
| `.vscode/settings.json` | VS Code editor settings |

## 📦 What's Installed

- **@playwright/test** - Main testing framework
- **JavaScript** - For type-safe code
- **dotenv** - Environment variable management

## 🚀 Next: Create Your First Custom Test

Once you're familiar with the framework:

1. Open `WRITING_TESTS.md` for test examples
2. Create a new test file: `tests/myfeature.spec.js`
3. Use existing page objects or create new ones
4. Run with: `npm test myfeature.spec.js`

## 📞 Questions?

Refer to:
- **Playwright Docs**: https://playwright.dev/
- **WRITING_TESTS.md**: Built with common patterns and examples
- **README.md**: Detailed framework documentation

## ✨ You're Ready!

Your Playwright automation framework is fully set up and ready to use. Start with:

```bash
npm run test:ui
```

This will give you an interactive view of all tests and help you understand the application structure.

Happy testing! 🎉
