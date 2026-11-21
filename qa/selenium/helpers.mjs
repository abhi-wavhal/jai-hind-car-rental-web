import fs from 'fs';
import path from 'path';
import { By, until } from 'selenium-webdriver';
import { CONFIG } from './config.mjs';

/**
 * Ensures the target screenshots directory exists.
 */
function ensureScreenshotDir() {
  if (!fs.existsSync(CONFIG.screenshotsDir)) {
    fs.mkdirSync(CONFIG.screenshotsDir, { recursive: true });
  }
}

/**
 * Captures a screenshot and saves it to the scratch screenshots directory.
 * @param {import('selenium-webdriver').WebDriver} driver 
 * @param {string} filename 
 * @returns {Promise<string>}
 */
export async function takeScreenshot(driver, filename) {
  ensureScreenshotDir();
  const cleanName = filename.endsWith('.png') ? filename : `${filename}.png`;
  const filePath = path.join(CONFIG.screenshotsDir, cleanName);

  const imageBase64 = await driver.takeScreenshot();
  fs.writeFileSync(filePath, imageBase64, 'base64');
  console.log(`[Screenshot Captured] ${cleanName}`);
  return filePath;
}

/**
 * Waits for an element to be located and visible.
 * @param {import('selenium-webdriver').WebDriver} driver 
 * @param {string} cssSelector 
 * @param {number} timeoutMs 
 * @returns {Promise<import('selenium-webdriver').WebElement>}
 */
export async function waitForSelector(driver, cssSelector, timeoutMs = CONFIG.timeouts.element) {
  const locator = By.css(cssSelector);
  await driver.wait(until.elementLocated(locator), timeoutMs);
  const element = await driver.findElement(locator);
  await driver.wait(until.elementIsVisible(element), timeoutMs);
  return element;
}

/**
 * Sets theme via UI button toggle or direct context attribute.
 * @param {import('selenium-webdriver').WebDriver} driver 
 * @param {'dark' | 'light'} targetTheme 
 */
export async function setTheme(driver, targetTheme) {
  const currentTheme = await driver.executeScript(() => {
    return document.documentElement.getAttribute('data-theme') || 'dark';
  });

  if (currentTheme !== targetTheme) {
    // Attempt clicking theme button in header or dev banner
    try {
      const themeBtn = await driver.findElement(By.css('button[aria-label*="Switch to"]'));
      await themeBtn.click();
      await driver.sleep(350); // Allow 320ms transition class to settle
    } catch {
      // Fallback: direct DOM attribute + storage change
      await driver.executeScript((t) => {
        document.documentElement.setAttribute('data-theme', t);
        try {
          localStorage.setItem('jai-hind-theme', t);
        } catch {}
      }, targetTheme);
      await driver.sleep(100);
    }
  }

  // Verify
  const verifiedTheme = await driver.executeScript(() => {
    return document.documentElement.getAttribute('data-theme');
  });
  if (verifiedTheme !== targetTheme) {
    // Force sync
    await driver.executeScript((t) => {
      document.documentElement.setAttribute('data-theme', t);
      try {
        localStorage.setItem('jai-hind-theme', t);
      } catch {}
    }, targetTheme);
  }
}

/**
 * Sets browser viewport dimensions.
 * @param {import('selenium-webdriver').WebDriver} driver 
 * @param {{ width: number, height: number }} viewport 
 */
export async function setViewport(driver, viewport) {
  try {
    if (viewport.width < 600) {
      await driver.sendDevToolsCommand('Emulation.setDeviceMetricsOverride', {
        width: viewport.width,
        height: viewport.height,
        deviceScaleFactor: 2,
        mobile: true,
      });
    } else {
      try {
        await driver.sendDevToolsCommand('Emulation.clearDeviceMetricsOverride');
      } catch {}
      await driver.manage().window().setRect({ width: viewport.width, height: viewport.height });
    }
  } catch {
    await driver.manage().window().setRect({ width: viewport.width, height: viewport.height });
  }
  await driver.sleep(200); // Allow responsive layout reflow
}

