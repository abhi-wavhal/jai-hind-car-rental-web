import os from 'os';
import path from 'path';
import { Builder } from 'selenium-webdriver';
import chrome from 'selenium-webdriver/chrome.js';
import edge from 'selenium-webdriver/edge.js';
import { CONFIG } from './config.mjs';

process.env.SE_CACHE_PATH = CONFIG.cacheDir;
process.env.SE_AVOID_STATS = 'true';

/**
 * Creates a configured WebDriver instance.
 * @param {'chrome' | 'edge'} browserName 
 * @param {{ width: number, height: number }} viewport 
 * @returns {Promise<import('selenium-webdriver').WebDriver>}
 */
export async function createDriver(browserName = 'auto', viewport = CONFIG.viewports.desktop) {
  const isHeadless = process.env.HEADLESS !== 'false';
  const width = viewport.width;
  const height = viewport.height;

  async function buildEdge() {
    const options = new edge.Options();
    if (isHeadless) {
      options.addArguments('--headless=new');
    }
    const edgeUserDataDir = path.join(os.tmpdir(), `selenium_edge_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`);
    options.addArguments(
      '--disable-gpu',
      '--no-sandbox',
      '--disable-dev-shm-usage',
      '--disable-background-networking',
      `--user-data-dir=${edgeUserDataDir}`,
      `--window-size=${width},${height}`
    );
    options.setLoggingPrefs({ browser: 'ALL' });

    const driver = await new Builder()
      .forBrowser('MicrosoftEdge')
      .setEdgeOptions(options)
      .build();

    await driver.manage().window().setRect({ width, height });
    await driver.manage().setTimeouts({
      pageLoad: CONFIG.timeouts.pageLoad,
      implicit: 0,
      script: CONFIG.timeouts.script,
    });
    return driver;
  }

  async function buildChrome() {
    const options = new chrome.Options();
    if (isHeadless) {
      options.addArguments('--headless=new');
    }
    const chromeUserDataDir = path.join(os.tmpdir(), `selenium_chrome_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`);
    options.addArguments(
      '--disable-gpu',
      '--no-sandbox',
      '--disable-dev-shm-usage',
      `--user-data-dir=${chromeUserDataDir}`,
      `--window-size=${width},${height}`
    );
    options.setLoggingPrefs({ browser: 'ALL' });

    const driver = await new Builder()
      .forBrowser('chrome')
      .setChromeOptions(options)
      .build();

    await driver.manage().window().setRect({ width, height });
    await driver.manage().setTimeouts({
      pageLoad: CONFIG.timeouts.pageLoad,
      implicit: 0,
      script: CONFIG.timeouts.script,
    });
    return driver;
  }

  // By default on Windows, Edge Chromium is the reliable, isolated driver that does not conflict with user Chrome sessions
  if (process.env.FORCE_CHROME === 'true' && browserName.toLowerCase() === 'chrome') {
    try {
      return await buildChrome();
    } catch (err) {
      console.warn(`[WebDriver] Chrome failed (${err.message}). Falling back to Edge Chromium...`);
      return await buildEdge();
    }
  }

  return await buildEdge();
}

