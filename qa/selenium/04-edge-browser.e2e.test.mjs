import { describe, it, before, after } from 'node:test';
import assert from 'node:assert';
import { By } from 'selenium-webdriver';
import { createDriver } from './browser.mjs';
import { CONFIG } from './config.mjs';
import { takeScreenshot, waitForSelector, setTheme, setViewport } from './helpers.mjs';
import { checkHorizontalOverflow, checkBrokenImages } from './diagnostics.mjs';

describe('Microsoft Edge Cross-Browser E2E Verification', () => {
  let driver;

  before(async () => {
    try {
      driver = await createDriver('edge', CONFIG.viewports.desktop);
    } catch (err) {
      console.warn('Edge WebDriver unavailable:', err.message);
    }
  });

  after(async () => {
    if (driver) {
      await driver.quit();
    }
  });

  it('renders Fleet Preview flawlessly on Microsoft Edge Desktop (1440x900)', async (t) => {
    if (!driver) {
      t.skip('Microsoft Edge not available for testing in this environment');
      return;
    }

    await driver.get(`${CONFIG.devBaseUrl}${CONFIG.fleetPreviewPath}`);
    await waitForSelector(driver, 'main');
    await setTheme(driver, 'dark');

    // Verify 8 vehicle cards
    const cards = await driver.findElements(By.css('main article'));
    assert.strictEqual(cards.length, 8, 'Edge must render all 8 vehicle cards');

    // Check horizontal overflow
    const overflow = await checkHorizontalOverflow(driver);
    assert.strictEqual(overflow.hasOverflow, false, 'Edge desktop should have no horizontal overflow');

    // Check broken images
    const broken = await checkBrokenImages(driver);
    assert.strictEqual(broken.length, 0, 'Edge should have zero broken images');

    // Capture screenshot: phase4_1_18_edge_desktop_fleet_dark.png
    await takeScreenshot(driver, 'phase4_1_18_edge_desktop_fleet_dark.png');
  });

  it('renders Fleet Preview on Microsoft Edge Mobile (390x844) with no layout breakage', async (t) => {
    if (!driver) {
      t.skip('Microsoft Edge not available for testing in this environment');
      return;
    }

    await setViewport(driver, CONFIG.viewports.mobile);
    await driver.get(`${CONFIG.devBaseUrl}${CONFIG.fleetPreviewPath}`);
    await waitForSelector(driver, 'main');
    await setTheme(driver, 'dark');

    // Check horizontal overflow
    const overflow = await checkHorizontalOverflow(driver);
    assert.strictEqual(overflow.hasOverflow, false, 'Edge mobile should have no horizontal overflow');

    // Capture screenshot: phase4_1_19_edge_mobile_fleet_dark.png
    await takeScreenshot(driver, 'phase4_1_19_edge_mobile_fleet_dark.png');

    await setViewport(driver, CONFIG.viewports.desktop);
  });
});

