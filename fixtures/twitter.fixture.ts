import { test as base } from '@playwright/test';
import * as fs from 'fs';

type TwitterFixtures = {
  twitterContext: any;
};

export const test = base.extend<TwitterFixtures>({
  twitterContext: async ({ browser }, use) => {
    // Load cookies
    const cookies = JSON.parse(fs.readFileSync('twitter-cookies.json', 'utf8'));
    
    // Create context with Twitter auth
    const context = await browser.newContext({
      viewport: { width: 1920, height: 1080 }
    });
    await context.addCookies(cookies);
    
    const page = await context.newPage();
    
    // Set dark mode
    await page.addInitScript(() => {
      localStorage.setItem('twitter_theme', 'dim');
    });
    
    await use({ context, page });
    
    await context.close();
  }
});

export { expect } from '@playwright/test';
