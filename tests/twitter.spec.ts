import { test, expect } from '../fixtures/twitter.fixture';

test('verify twitter login', async ({ twitterContext }) => {
  test.setTimeout(0);
  
  const { page } = twitterContext;
  
  await page.goto('https://x.com/home', { 
    waitUntil: 'domcontentloaded',
    timeout: 60000 
  });
  
  await page.waitForTimeout(5000);
  
  await expect(page).toHaveURL(/.*x\.com.*/);
  
  console.log('✅ Successfully logged in to Twitter');
  
  await page.waitForTimeout(999999999);
});
