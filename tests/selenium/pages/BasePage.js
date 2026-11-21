import { By, until } from 'selenium-webdriver';
import { CONFIG } from '../config/config.js';
import { DriverManager } from '../utils/driverManager.js';

export class BasePage {
  /**
   * @param {import('selenium-webdriver').WebDriver} driver 
   */
  constructor(driver) {
    this.driver = driver;
  }

  /**
   * Navigates to a specific path relative to baseUrl.
   */
  async navigate(relativePath = '') {
    const targetUrl = relativePath.startsWith('http')
      ? relativePath
      : `${CONFIG.baseUrl}${relativePath.startsWith('/') ? relativePath : `/${relativePath}`}`;
    await this.driver.get(targetUrl);
    await this.waitForPageReady();
  }

  /**
   * Waits for document.readyState === 'complete'.
   */
  async waitForPageReady(timeoutMs = CONFIG.timeouts.pageLoad) {
    await this.driver.wait(async () => {
      const state = await this.driver.executeScript('return document.readyState');
      return state === 'complete';
    }, timeoutMs);
  }

  /**
   * Locates an element and waits for it to become visible.
   */
  async waitForVisible(cssSelector, timeoutMs = CONFIG.timeouts.element) {
    const locator = By.css(cssSelector);
    await this.driver.wait(until.elementLocated(locator), timeoutMs);
    const element = await this.driver.findElement(locator);
    await this.driver.wait(until.elementIsVisible(element), timeoutMs);
    return element;
  }

  /**
   * Locates an element if present in DOM without requiring visibility.
   */
  async waitForLocated(cssSelector, timeoutMs = CONFIG.timeouts.element) {
    const locator = By.css(cssSelector);
    await this.driver.wait(until.elementLocated(locator), timeoutMs);
    return await this.driver.findElement(locator);
  }

  /**
   * Clicks an element after waiting for visibility and clickability.
   */
  async click(cssSelector, timeoutMs = CONFIG.timeouts.element) {
    const el = await this.waitForVisible(cssSelector, timeoutMs);
    await this.driver.executeScript("arguments[0].scrollIntoView({ behavior: 'instant', block: 'center' });", el);
    try {
      await el.click();
    } catch {
      // Fallback click via script in case of overlay animation
      await this.driver.executeScript('arguments[0].click();', el);
    }
  }

  /**
   * Types text into an input field.
   */
  async type(cssSelector, text, clearFirst = true) {
    const el = await this.waitForVisible(cssSelector);
    if (clearFirst) {
      await el.clear();
      // Handle React synthetic onChange triggering
      await this.driver.executeScript((input) => {
        input.value = '';
        input.dispatchEvent(new Event('input', { bubbles: true }));
      }, el);
    }
    await el.sendKeys(text);
  }

  /**
   * Gets text content of an element.
   */
  async getText(cssSelector) {
    const el = await this.waitForVisible(cssSelector);
    return (await el.getText()).trim();
  }

  /**
   * Gets an attribute value.
   */
  async getAttribute(cssSelector, attributeName) {
    const el = await this.waitForLocated(cssSelector);
    return await el.getAttribute(attributeName);
  }

  /**
   * Checks if an element is currently displayed.
   */
  async isVisible(cssSelector) {
    try {
      const elements = await this.driver.findElements(By.css(cssSelector));
      if (elements.length === 0) return false;
      return await elements[0].isDisplayed();
    } catch {
      return false;
    }
  }

  /**
   * Counts number of matching elements.
   */
  async countElements(cssSelector) {
    const elements = await this.driver.findElements(By.css(cssSelector));
    return elements.length;
  }

  /**
   * Captures a screenshot.
   */
  async takeScreenshot(filename) {
    return await DriverManager.captureScreenshot(this.driver, filename);
  }

  /**
   * Retrieves active theme from html data-theme attribute.
   */
  async getTheme() {
    return await this.driver.executeScript(() => {
      return document.documentElement.getAttribute('data-theme') || 'dark';
    });
  }

  /**
   * Toggles or sets theme.
   */
  async setTheme(targetTheme) {
    await this.driver.executeScript((t) => {
      document.documentElement.setAttribute('data-theme', t);
      try {
        localStorage.setItem('jai-hind-theme', t);
      } catch {}
    }, targetTheme);
    await new Promise((r) => setTimeout(r, CONFIG.timeouts.transition));
  }

  /**
   * Verifies no horizontal scrollbar / overflow exists on current page.
   * Returns { hasOverflow: boolean, scrollWidth: number, clientWidth: number }
   */
  async checkHorizontalOverflow() {
    return await this.driver.executeScript(() => {
      const doc = document.documentElement;
      const body = document.body;
      const scrollWidth = Math.max(doc.scrollWidth, body.scrollWidth);
      const clientWidth = doc.clientWidth;
      const hasOverflow = scrollWidth > clientWidth;
      return { hasOverflow, scrollWidth, clientWidth };
    });
  }

  /**
   * Runs an axe-core accessibility scan if script is available.
   */
  async runA11yScan() {
    try {
      const results = await this.driver.executeAsyncScript((done) => {
        if (typeof window.axe === 'undefined') {
          done({ skipped: true, violations: [] });
          return;
        }
        window.axe.run({ runOnly: ['wcag2a', 'wcag2aa'] }, (err, results) => {
          if (err) done({ error: err.message, violations: [] });
          else done(results);
        });
      });
      return results;
    } catch {
      return { skipped: true, violations: [] };
    }
  }
}
