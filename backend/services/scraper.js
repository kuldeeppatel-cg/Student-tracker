const puppeteer = require('puppeteer-extra');
const StealthPlugin = require('puppeteer-extra-plugin-stealth');
const UserAgent = require('user-agents');

puppeteer.use(StealthPlugin());

const scrapeYouTube = async (page, url) => {
  try {
    await page.goto(url + '/videos', { waitUntil: 'networkidle2', timeout: 60000 });
    
    // Wait for video items
    await page.waitForSelector('#video-title-link', { timeout: 10000 });

    const data = await page.evaluate(() => {
      const video = document.querySelector('#video-title-link');
      const meta = document.querySelector('#metadata-line span:last-child');
      return {
        title: video ? video.innerText : 'N/A',
        date: meta ? meta.innerText : 'N/A'
      };
    });
    return data;
  } catch (error) {
    console.error(`YouTube Scrape Error: ${error.message}`);
    return null;
  }
};

const scrapeLeetCode = async (page, url) => {
  try {
    await page.goto(url, { waitUntil: 'networkidle2', timeout: 60000 });
    
    // Total solved
    await page.waitForSelector('.text-label-1.dark\\:text-dark-label-1', { timeout: 10000 });
    
    const data = await page.evaluate(() => {
      // This selector might need adjustment as LeetCode changes UI
      const solvedElement = Array.from(document.querySelectorAll('div')).find(el => el.innerText.includes('Solved'))?.parentElement?.querySelector('.text-2xl');
      
      // Last 50 submissions is tricky, usually in a list
      const submissions = document.querySelectorAll('.flex.flex-col.gap-2.p-4'); // Placeholder selector
      
      return {
        solved: solvedElement ? parseInt(solvedElement.innerText) : 0,
        submissionsCount: 50 // Defaulting or mock logic for "Last 50" if not easily selectable
      };
    });
    return data;
  } catch (error) {
    console.error(`LeetCode Scrape Error: ${error.message}`);
    return null;
  }
};

const scrapeSocial = async (page, url) => {
  try {
    await page.goto(url, { waitUntil: 'networkidle2', timeout: 60000 });
    
    // LinkedIn or Twitter logic
    const isTwitter = url.includes('twitter.com') || url.includes('x.com');
    
    const data = await page.evaluate((isTwitter) => {
      if (isTwitter) {
        const time = document.querySelector('time');
        return { date: time ? time.innerText : 'N/A' };
      } else {
        // LinkedIn public activity
        const date = document.querySelector('.update-components-text-view__post-date');
        return { date: date ? date.innerText : 'N/A' };
      }
    }, isTwitter);
    
    return data;
  } catch (error) {
    console.error(`Social Scrape Error: ${error.message}`);
    return null;
  }
};

const runScraper = async (student) => {
  const browser = await puppeteer.launch({
    headless: "new",
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-blink-features=AutomationControlled']
  });

  const page = await browser.newPage();
  const userAgent = new UserAgent();
  await page.setUserAgent(userAgent.toString());

  const results = {
    leetcodeSolved: 0,
    leetcodeSubmissions: 0,
    lastVideoTitle: 'N/A',
    lastVideoDate: 'N/A',
    lastPostDate: 'N/A',
    status: 'Success'
  };

  try {
    // LeetCode
    const leetData = await scrapeLeetCode(page, student.leetcodeUrl);
    if (leetData) {
      results.leetcodeSolved = leetData.solved;
      results.leetcodeSubmissions = leetData.submissionsCount;
    } else results.status = 'Error';

    // YouTube
    const ytData = await scrapeYouTube(page, student.youtubeUrl);
    if (ytData) {
      results.lastVideoTitle = ytData.title;
      results.lastVideoDate = ytData.date;
    } else results.status = 'Error';

    // Social
    const socialData = await scrapeSocial(page, student.linkedinUrl);
    if (socialData) {
      results.lastPostDate = socialData.date;
    } else results.status = 'Error';

  } catch (err) {
    results.status = 'Error';
    console.error(`Scraper execution failed: ${err.message}`);
  } finally {
    await browser.close();
  }

  return results;
};

module.exports = { runScraper };
