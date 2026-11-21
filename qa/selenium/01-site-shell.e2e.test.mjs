import { describe, it, before, after } from 'node:test';
import assert from 'node:assert';
import { By, until } from 'selenium-webdriver';
import { createDriver } from './browser.mjs';
import { CONFIG } from './config.mjs';
import { takeScreenshot, waitForSelector, setTheme, setViewport } from './helpers.mjs';
import { getConsoleErrors, checkHorizontalOverflow } from './diagnostics.mjs';

describe('Global Site Shell & Navigation E2E Verification', () => {
  let driver;

  before(async () => {
    driver = await createDriver('chrome', CONFIG.viewports.desktop);
  });

  after(async () => {
    if (driver) {
      await driver.quit();
    }
  });

  it('renders home page with brand text, navigation, and footer in dark mode', async () => {
    await driver.get(`${CONFIG.devBaseUrl}/`);
    await waitForSelector(driver, 'header');

    // Ensure dark theme is active
    await setTheme(driver, 'dark');

    // Verify brand wordmark
    const brandTitle = await driver.findElement(By.css('header a[aria-label*="Home"]')).getText();
    assert.match(brandTitle, /Jai Hind Car Rental/i, 'Brand title should be present');
    assert.match(brandTitle, /DRIVE YOUR JOURNEY WITH COMFORT/i, 'Brand tagline should be present');

    // Verify desktop navigation links
    const nav = await driver.findElement(By.css('nav[aria-label="Main Navigation"]'));
    const navText = await nav.getText();
    assert.match(navText, /Home/i, 'Home link should be present');
    assert.match(navText, /Explore Cars/i, 'Explore Cars link should be present');
    assert.match(navText, /How It Works/i, 'How It Works link should be present');
    assert.match(navText, /About/i, 'About link should be present');
    assert.match(navText, /Contact/i, 'Contact link should be present');

    // Verify footer
    const footer = await driver.findElement(By.css('footer'));
    const footerText = await footer.getText();
    assert.match(footerText, /Jai Hind Car Rental/i, 'Footer brand should be present');
    assert.match(footerText, /Pune/i, 'Pune location should be in footer');

    // Verify no horizontal overflow
    const overflow = await checkHorizontalOverflow(driver);
    assert.strictEqual(overflow.hasOverflow, false, 'Desktop home page should have no horizontal overflow');

    // Capture screenshot: phase4_1_01_desktop_home_dark.png
    await takeScreenshot(driver, 'phase4_1_01_desktop_home_dark.png');
  });

  it('toggles to Porcelain & Pearl light theme correctly and renders glass styling', async () => {
    await driver.get(`${CONFIG.devBaseUrl}/`);
    await waitForSelector(driver, 'header');

    // Switch to light theme
    await setTheme(driver, 'light');

    const htmlTheme = await driver.executeScript(() => document.documentElement.getAttribute('data-theme'));
    assert.strictEqual(htmlTheme, 'light', 'HTML data-theme attribute should be light');

    // Capture screenshot: phase4_1_02_desktop_home_light.png
    await takeScreenshot(driver, 'phase4_1_02_desktop_home_light.png');
  });

  it('handles mobile navigation drawer in both dark and light modes without layout breaking', async () => {
    // Switch to mobile viewport
    await setViewport(driver, CONFIG.viewports.mobile);
    await driver.get(`${CONFIG.devBaseUrl}/`);
    await waitForSelector(driver, 'header');

    // Test mobile drawer in dark theme
    await setTheme(driver, 'dark');

    // Find and click hamburger
    const hamburger = await waitForSelector(driver, 'button[aria-label*="navigation menu"]');
    await hamburger.click();
    await driver.sleep(400); // Allow drawer animation

    // Verify drawer is open
    const isExpanded = await hamburger.getAttribute('aria-expanded');
    assert.strictEqual(isExpanded, 'true', 'Hamburger should have aria-expanded=true');

    // Verify drawer has nav links
    const drawerLinks = await driver.findElements(By.css('#mobile-drawer a, aside a, [role="dialog"] a'));
    assert.ok(drawerLinks.length >= 4, 'Mobile drawer should display navigation links');

    // Check horizontal overflow with drawer open
    const overflowMobileDark = await checkHorizontalOverflow(driver);
    assert.strictEqual(overflowMobileDark.hasOverflow, false, 'Mobile drawer open should have no horizontal overflow');

    // Capture screenshot: phase4_1_11_mobile_nav_drawer_open_dark.png
    await takeScreenshot(driver, 'phase4_1_11_mobile_nav_drawer_open_dark.png');

    // Test mobile drawer theme toggle inside drawer
    const drawerThemeToggle = await driver.findElement(By.css('button[aria-label="Toggle Theme Mode"], button[role="switch"]'));
    await drawerThemeToggle.click();
    await driver.sleep(350);

    // Capture screenshot: phase4_1_12_mobile_nav_drawer_open_light.png
    await takeScreenshot(driver, 'phase4_1_12_mobile_nav_drawer_open_light.png');

    // Close drawer via accessible close button
    const closeBtn = await driver.findElement(By.css('button[aria-label="Close drawer menu"]'));
    await closeBtn.click();
    await driver.sleep(300);

    // Reset to desktop viewport for subsequent tests
    await setViewport(driver, CONFIG.viewports.desktop);
  });

  it('has zero SEVERE console errors on the home page', async () => {
    await driver.get(`${CONFIG.devBaseUrl}/`);
    await driver.sleep(500);
    const errors = await getConsoleErrors(driver);
    const severe = errors.filter(e => e.level === 'SEVERE');
    assert.strictEqual(severe.length, 0, `Expected 0 severe console errors, got: ${JSON.stringify(severe)}`);
  });
});
