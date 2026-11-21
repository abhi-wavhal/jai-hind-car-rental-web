import { describe, it, before, after } from 'node:test';
import assert from 'node:assert';
import { By } from 'selenium-webdriver';
import { createDriver } from './browser.mjs';
import { CONFIG } from './config.mjs';
import { waitForSelector, setTheme, setViewport } from './helpers.mjs';
import { runAxeAudit } from './diagnostics.mjs';

describe('Automated axe-core Accessibility (a11y) Verification', () => {
  let driver;

  before(async () => {
    driver = await createDriver('chrome', CONFIG.viewports.desktop);
  });

  after(async () => {
    if (driver) {
      await driver.quit();
    }
  });

  it('verifies Home page has zero critical or serious WCAG AA violations in dark mode', async () => {
    await driver.get(`${CONFIG.devBaseUrl}/`);
    await waitForSelector(driver, 'header');
    await setTheme(driver, 'dark');

    const results = await runAxeAudit(driver);
    const criticalOrSerious = results.violations.filter(
      v => v.impact === 'critical' || v.impact === 'serious'
    );

    if (criticalOrSerious.length > 0) {
      console.warn('Home Dark A11y Violations:', JSON.stringify(criticalOrSerious, null, 2));
    }

    assert.strictEqual(
      criticalOrSerious.length,
      0,
      `Home Dark has ${criticalOrSerious.length} critical/serious a11y violations: ${criticalOrSerious.map(v => v.id).join(', ')}`
    );
  });

  it('verifies Home page has zero critical or serious WCAG AA violations in light mode', async () => {
    await driver.get(`${CONFIG.devBaseUrl}/`);
    await waitForSelector(driver, 'header');
    await setTheme(driver, 'light');

    const results = await runAxeAudit(driver);
    const criticalOrSerious = results.violations.filter(
      v => v.impact === 'critical' || v.impact === 'serious'
    );

    if (criticalOrSerious.length > 0) {
      console.warn('Home Light A11y Violations:', JSON.stringify(criticalOrSerious, null, 2));
    }

    assert.strictEqual(
      criticalOrSerious.length,
      0,
      `Home Light has ${criticalOrSerious.length} critical/serious a11y violations: ${criticalOrSerious.map(v => v.id).join(', ')}`
    );

    await setTheme(driver, 'dark');
  });

  it('verifies Fleet Preview has zero critical or serious WCAG AA violations in dark mode', async () => {
    await driver.get(`${CONFIG.devBaseUrl}${CONFIG.fleetPreviewPath}`);
    await waitForSelector(driver, 'main');
    await setTheme(driver, 'dark');

    const results = await runAxeAudit(driver);
    const criticalOrSerious = results.violations.filter(
      v => v.impact === 'critical' || v.impact === 'serious'
    );

    if (criticalOrSerious.length > 0) {
      console.warn('Fleet Preview Dark A11y Violations:', JSON.stringify(criticalOrSerious, null, 2));
    }

    assert.strictEqual(
      criticalOrSerious.length,
      0,
      `Fleet Preview Dark has ${criticalOrSerious.length} critical/serious a11y violations: ${criticalOrSerious.map(v => v.id).join(', ')}`
    );
  });

  it('verifies Fleet Preview has zero critical or serious WCAG AA violations in light mode', async () => {
    await driver.get(`${CONFIG.devBaseUrl}${CONFIG.fleetPreviewPath}`);
    await waitForSelector(driver, 'main');
    await setTheme(driver, 'light');

    const results = await runAxeAudit(driver);
    const criticalOrSerious = results.violations.filter(
      v => v.impact === 'critical' || v.impact === 'serious'
    );

    if (criticalOrSerious.length > 0) {
      console.warn('Fleet Preview Light A11y Violations:', JSON.stringify(criticalOrSerious, null, 2));
    }

    assert.strictEqual(
      criticalOrSerious.length,
      0,
      `Fleet Preview Light has ${criticalOrSerious.length} critical/serious a11y violations: ${criticalOrSerious.map(v => v.id).join(', ')}`
    );

    await setTheme(driver, 'dark');
  });

  it('verifies Mobile Navigation Drawer has zero critical or serious WCAG AA violations', async () => {
    await setViewport(driver, CONFIG.viewports.mobile);
    await driver.get(`${CONFIG.devBaseUrl}/`);
    await waitForSelector(driver, 'header');

    // Open drawer
    const hamburger = await waitForSelector(driver, 'button[aria-label*="navigation menu"]');
    await hamburger.click();
    await driver.sleep(400);

    const results = await runAxeAudit(driver);
    const criticalOrSerious = results.violations.filter(
      v => v.impact === 'critical' || v.impact === 'serious'
    );

    if (criticalOrSerious.length > 0) {
      console.warn('Mobile Drawer A11y Violations:', JSON.stringify(criticalOrSerious, null, 2));
    }

    assert.strictEqual(
      criticalOrSerious.length,
      0,
      `Mobile Drawer has ${criticalOrSerious.length} critical/serious a11y violations: ${criticalOrSerious.map(v => v.id).join(', ')}`
    );

    // Close drawer
    const closeBtn = await driver.findElement(By.css('button[aria-label="Close drawer menu"]'));
    await closeBtn.click();
    await driver.sleep(300);

    await setViewport(driver, CONFIG.viewports.desktop);
  });
});

