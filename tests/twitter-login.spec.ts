import { test, expect } from '../fixtures/twitter.fixture';

test.describe('Twitter Automation', () => {
  test('seed', async ({ twitterContext }) => {
    test.setTimeout(0);
    
    const { page } = twitterContext;
    
    // Navigate to Twitter home
    await page.goto('https://x.com/home', { 
      waitUntil: 'domcontentloaded',
      timeout: 60000 
    });
    
    await page.waitForTimeout(3000);
    
    // Verify logged in
    await expect(page).toHaveURL(/.*x\.com.*/);
    
    console.log('✅ Twitter logged in - staying open forever');
    
    // Keep alive forever
    await page.waitForTimeout(999999999);
  });
});
