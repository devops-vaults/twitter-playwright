import { Page, Locator } from '@playwright/test';

export class TwitterHomePage {
  readonly page: Page;
  readonly tweetInput: Locator;
  readonly tweetButton: Locator;
  readonly tweets: Locator;

  constructor(page: Page) {
    this.page = page;
    this.tweetInput = page.getByRole('textbox', { name: /what is happening/i });
    this.tweetButton = page.getByRole('button', { name: /post/i });
    this.tweets = page.locator('article[data-testid="tweet"]');
  }

  async goto() {
    await this.page.goto('https://x.com/home', {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    });
    await this.page.waitForTimeout(3000);
  }

  async getTweetCount() {
    return await this.tweets.count();
  }

  async getTweetTexts(limit: number = 5) {
    const tweets = await this.tweets.all();
    const texts = [];
    
    for (let i = 0; i < Math.min(limit, tweets.length); i++) {
      const text = await tweets[i].locator('[data-testid="tweetText"]')
        .textContent()
        .catch(() => 'No text');
      texts.push(text);
    }
    
    return texts;
  }

  async scrollDown(pixels: number = 1500) {
    await this.page.mouse.wheel(0, pixels);
    await this.page.waitForTimeout(2000);
  }
}
