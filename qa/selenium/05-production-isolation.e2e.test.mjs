import { describe, it, before, after } from 'node:test';
import assert from 'node:assert';
import { By } from 'selenium-webdriver';
import { createDriver } from './browser.mjs';
import { CONFIG } from './config.mjs';
import { takeScreenshot, waitForSelector } from './helpers.mjs';

describe('Production Build Route Isolation Verification', () => {
  let driver;

  before(async () => {
    driver = await createDriver('chrome', CONFIG.viewports.desktop);
  });

  after(async () => {
    if (driver) {
      await driver.quit();
    }
  });

  it('strictly isolates internal dev preview routes and renders 404 in production preview', async () => {
    await driver.get(`${CONFIG.previewBaseUrl}${CONFIG.fleetPreviewPath}`);
    await waitForSelector(driver, 'h1');

    // Verify NotFoundPage is rendered
    const h1Text = await driver.findElement(By.css('h1')).getText();
    assert.match(h1Text, /Page Not Found/i, 'Production build must render 404 Page Not Found for __fleet-preview');

    // Verify 404 badge
    const bodyText = await driver.findElement(By.css('body')).getText();
    assert.match(bodyText, /404 ERROR/i, 'Must display 404 Error badge');

    // Verify dev banner and preview grid are absent
    const devBanners = await driver.findElements(By.xpath("//*[contains(text(), 'DEVELOPMENT PREVIEW ONLY')]"));
    assert.strictEqual(devBanners.length, 0, 'Internal dev banner must NOT exist in production build');

    const vehicleCards = await driver.findElements(By.css('article'));
    assert.strictEqual(vehicleCards.length, 0, 'Internal dev vehicle cards must NOT exist on production 404 page');

    // Capture screenshot: phase4_1_20_production_isolation_404.png
    await takeScreenshot(driver, 'phase4_1_20_production_isolation_404.png');
  });
});

