import { test, expect } from '../fixtures/twitter.fixture';
import { TwitterHomePage } from '../pages/TwitterHomePage';

test('scrape timeline tweets', async ({ twitterContext }) => {
  test.setTimeout(0);
  
  const { page } = twitterContext;
  const homePage = new TwitterHomePage(page);
  
  await homePage.goto();
  
  const tweetCount = await homePage.getTweetCount();
  console.log(`Found ${tweetCount} tweets`);
  
  const tweets = await homePage.getTweetTexts(5);
  tweets.forEach((text, i) => {
    console.log(`\nTweet ${i + 1}:`);
    console.log(text?.substring(0, 100));
  });
  
  await homePage.scrollDown();
  
  console.log('\n✅ Timeline scraping complete');
  
  await page.waitForTimeout(999999999);
});
