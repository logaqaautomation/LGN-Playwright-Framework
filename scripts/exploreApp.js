/**
 * Helper script to explore the application and identify selectors
 * Run: npm run codegen
 * Or manually: npx playwright codegen https://loga-insurance-application.onrender.com
 */

import { chromium } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

async function exploreApp() {
  const browser = await chromium.launch();
  const context = await browser.createBrowserContext();
  const page = await context.newPage();

  // Print page structure
  console.log('🔍 Exploring the insurance application...\n');

  try {
    // Navigate to the application
    console.log(`📍 Navigating to: ${process.env.BASE_URL}`);
    await page.goto(process.env.BASE_URL);

    // Wait for page load
    await page.waitForLoadState('networkidle');

    // Get page title
    const title = await page.title();
    console.log(`📄 Page Title: ${title}\n`);

    // Get all input fields
    const inputs = await page.locator('input').all();
    console.log(`✏️  Found ${inputs.length} input fields:`);
    for (let i = 0; i < inputs.length; i++) {
      const input = inputs[i];
      const type = await input.getAttribute('type');
      const name = await input.getAttribute('name');
      const placeholder = await input.getAttribute('placeholder');
      console.log(
        `   [${i}] Type: ${type}, Name: ${name}, Placeholder: ${placeholder}`
      );
    }

    // Get all buttons
    const buttons = await page.locator('button').all();
    console.log(`\n🔘 Found ${buttons.length} buttons:`);
    for (let i = 0; i < buttons.length; i++) {
      const button = buttons[i];
      const text = await button.textContent();
      console.log(`   [${i}] ${text?.trim()}`);
    }

    // Get all links
    const links = await page.locator('a').all();
    console.log(`\n🔗 Found ${links.length} links:`);
    for (let i = 0; i < Math.min(5, links.length); i++) {
      const link = links[i];
      const text = await link.textContent();
      const href = await link.getAttribute('href');
      console.log(`   [${i}] ${text?.trim()} -> ${href}`);
    }

    console.log(
      '\n✅ Exploration complete! Review the output above to identify selectors.'
    );
    console.log(
      '💡 Tip: Use "npm run codegen" for interactive selector generation.\n'
    );
  } catch (error) {
    console.error('❌ Error exploring app:', error);
  } finally {
    await context.close();
    await browser.close();
  }
}

exploreApp();
