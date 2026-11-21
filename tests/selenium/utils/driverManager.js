import os from 'os';
import path from 'path';
import fs from 'fs';
import { Builder } from 'selenium-webdriver';
import chrome from 'selenium-webdriver/chrome.js';
import edge from 'selenium-webdriver/edge.js';
import { CONFIG } from '../config/config.js';

// Instruct Selenium to reuse existing driver cache
process.env.SE_CACHE_PATH = CONFIG.paths.cacheDir;
process.env.SE_AVOID_STATS = 'true';

export class DriverManager {
  /**
   * Initializes WebDriver with appropriate browser and isolated profile.
   * @param {'chrome' | 'edge' | 'auto'} browserPreference 
   * @param {{ width: number, height: number, isMobile?: boolean }} viewport 
   * @returns {Promise<import('selenium-webdriver').WebDriver>}
   */
  static async createDriver(browserPreference = 'auto', viewport = CONFIG.viewports.desktopLarge) {
    const isHeadless = process.env.HEADLESS !== 'false';
    const width = viewport.width;
    const height = viewport.height;

    async function buildEdge() {
      const options = new edge.Options();
      if (isHeadless) {
        options.addArguments('--headless=new');
      }
      const tmpDir = path.join(os.tmpdir(), `se_edge_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`);
      options.addArguments(
        '--disable-gpu',
        '--no-sandbox',
        '--disable-dev-shm-usage',
        '--disable-background-networking',
        `--user-data-dir=${tmpDir}`,
        `--window-size=${width},${height}`
      );
      options.setLoggingPrefs({ browser: 'ALL' });

      const driver = await new Builder()
        .forBrowser('MicrosoftEdge')
        .setEdgeOptions(options)
        .build();

      await driver.manage().setTimeouts({
        pageLoad: CONFIG.timeouts.pageLoad,
        implicit: 0,
        script: CONFIG.timeouts.script,
      });

      await DriverManager.setViewport(driver, viewport);
      return driver;
    }

    async function buildChrome() {
      const options = new chrome.Options();
      if (isHeadless) {
        options.addArguments('--headless=new');
      }
      const tmpDir = path.join(os.tmpdir(), `se_chrome_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`);
      options.addArguments(
        '--disable-gpu',
        '--no-sandbox',
        '--disable-dev-shm-usage',
        `--user-data-dir=${tmpDir}`,
        `--window-size=${width},${height}`
      );
      options.setLoggingPrefs({ browser: 'ALL' });

      const driver = await new Builder()
        .forBrowser('chrome')
        .setChromeOptions(options)
        .build();

      await driver.manage().setTimeouts({
        pageLoad: CONFIG.timeouts.pageLoad,
        implicit: 0,
        script: CONFIG.timeouts.script,
      });

      await DriverManager.setViewport(driver, viewport);
      return driver;
    }

    if (browserPreference.toLowerCase() === 'chrome' || process.env.FORCE_CHROME === 'true') {
      try {
        return await buildChrome();
      } catch (err) {
        console.warn(`[DriverManager] Chrome launch failed (${err.message}). Falling back to Edge...`);
        return await buildEdge();
      }
    }

    // Default to Edge on Windows for 100% reliable headless session isolation
    try {
      return await buildEdge();
    } catch (err) {
      console.warn(`[DriverManager] Edge launch failed (${err.message}). Trying Chrome...`);
      return await buildChrome();
    }
  }

  /**
   * Sets viewport dimensions using CDP for mobile or window rect for desktop.
   * @param {import('selenium-webdriver').WebDriver} driver 
   * @param {{ width: number, height: number, isMobile?: boolean }} viewport 
   */
  static async setViewport(driver, viewport) {
    if (viewport.width < 600 || viewport.isMobile) {
      try {
        await driver.sendDevToolsCommand('Emulation.setDeviceMetricsOverride', {
          width: viewport.width,
          height: viewport.height,
          deviceScaleFactor: 2,
          mobile: true,
        });
      } catch {
        await driver.manage().window().setRect({ width: viewport.width, height: viewport.height });
      }
    } else {
      try {
        await driver.sendDevToolsCommand('Emulation.clearDeviceMetricsOverride');
      } catch {}
      await driver.manage().window().setRect({ width: viewport.width, height: viewport.height });
    }
    // Allow reflow
    await new Promise((resolve) => setTimeout(resolve, 150));
  }

  /**
   * Captures full screenshot and writes to reports/screenshots.
   * @param {import('selenium-webdriver').WebDriver} driver 
   * @param {string} filename 
   * @returns {Promise<string>}
   */
  static async captureScreenshot(driver, filename) {
    const cleanName = filename.endsWith('.png') ? filename : `${filename}.png`;
    const targetPath = path.join(CONFIG.paths.screenshotsDir, cleanName);

    if (!fs.existsSync(CONFIG.paths.screenshotsDir)) {
      fs.mkdirSync(CONFIG.paths.screenshotsDir, { recursive: true });
    }

    try {
      const base64 = await driver.takeScreenshot();
      fs.writeFileSync(targetPath, base64, 'base64');
      return targetPath;
    } catch (err) {
      console.error(`[DriverManager] Failed to capture screenshot ${cleanName}:`, err.message);
      return '';
    }
  }

  /**
   * Collects browser console logs and filters for severe warnings/errors.
   * @param {import('selenium-webdriver').WebDriver} driver 
   * @returns {Promise<Array<{ level: string, message: string }>>}
   */
  static async getConsoleErrors(driver) {
    try {
      const logs = await driver.manage().logs().get('browser');
      return logs
        .filter((entry) => entry.level.name === 'SEVERE')
        .filter((entry) => {
          const msg = entry.message || '';
          if (msg.includes('ntp.msn.com') || msg.includes('assets.msn.com')) return false;
          if (msg.includes('chrome-extension://') || msg.includes('edge://')) return false;
          if (msg.includes('WebSocket connection to') && msg.includes('Back-Forward Cache')) return false;
          if (msg.includes('favicon.ico') || msg.includes('fonts.googleapis.com')) return false;
          return true;
        })
        .map((entry) => ({ level: entry.level.name, message: entry.message }));
    } catch {
      return [];
    }
  }
}
