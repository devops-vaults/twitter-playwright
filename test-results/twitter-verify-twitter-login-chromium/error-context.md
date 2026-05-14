# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: twitter.spec.ts >> verify twitter login
- Location: tests/twitter.spec.ts:3:5

# Error details

```
Error: page.waitForTimeout: Target page, context or browser has been closed
```

# Test source

```ts
  1  | import { test, expect } from '../fixtures/twitter.fixture';
  2  | 
  3  | test('verify twitter login', async ({ twitterContext }) => {
  4  |   test.setTimeout(0);
  5  |   
  6  |   const { page } = twitterContext;
  7  |   
  8  |   await page.goto('https://x.com/home', { 
  9  |     waitUntil: 'domcontentloaded',
  10 |     timeout: 60000 
  11 |   });
  12 |   
  13 |   await page.waitForTimeout(5000);
  14 |   
  15 |   await expect(page).toHaveURL(/.*x\.com.*/);
  16 |   
  17 |   console.log('✅ Successfully logged in to Twitter');
  18 |   
> 19 |   await page.waitForTimeout(999999999);
     |              ^ Error: page.waitForTimeout: Target page, context or browser has been closed
  20 | });
  21 | 
```