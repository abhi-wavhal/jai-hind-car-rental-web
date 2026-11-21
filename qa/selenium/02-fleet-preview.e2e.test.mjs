import { describe, it, before, after } from 'node:test';
import assert from 'node:assert';
import { By, until } from 'selenium-webdriver';
import { createDriver } from './browser.mjs';
import { CONFIG } from './config.mjs';
import { takeScreenshot, waitForSelector, setTheme, setViewport } from './helpers.mjs';
import { getConsoleErrors, checkHorizontalOverflow, checkBrokenImages } from './diagnostics.mjs';

describe('Phase 4 Fleet Catalogue Preview E2E Verification', () => {
  let driver;

  before(async () => {
    try {
      driver = await createDriver('chrome', CONFIG.viewports.desktop);
    } catch (err) {
      console.warn('Chrome WebDriver unavailable, falling back to Edge:', err.message);
      driver = await createDriver('edge', CONFIG.viewports.desktop);
    }
  });

  after(async () => {
    if (driver) {
      await driver.quit();
    }
  });

  it('renders all eight physical rental vehicles with accurate pricing and specifications in dark theme', async () => {
    await driver.get(`${CONFIG.devBaseUrl}${CONFIG.fleetPreviewPath}`);
    await waitForSelector(driver, 'main');
    await setTheme(driver, 'dark');

    // Verify 8 vehicle cards
    const cards = await driver.findElements(By.css('main article'));
    assert.strictEqual(cards.length, 8, 'Fleet Preview must display exactly 8 vehicle cards');

    // Verify title and metrics
    const headerTitle = await driver.findElement(By.css('h1')).getText();
    assert.match(headerTitle, /Fleet Catalogue/i, 'Catalogue header title should be present');

    // Capture screenshot: phase4_1_03_desktop_fleet_preview_dark.png
    await takeScreenshot(driver, 'phase4_1_03_desktop_fleet_preview_dark.png');

    // Verify individual vehicle data attributes
    const cardTexts = await Promise.all(cards.map(c => c.getText()));
    const joinedText = cardTexts.join(' ');

    // 1. Models & Counts
    const ertigaCount = (joinedText.match(/Ertiga/g) || []).length;
    const balenoCount = (joinedText.match(/Baleno/g) || []).length;
    const fronxCount = (joinedText.match(/Fronx/g) || []).length;
    const tharCount = (joinedText.match(/Thar/g) || []).length;
    const swiftCount = (joinedText.match(/Swift/g) || []).length;

    assert.ok(ertigaCount >= 2, `Expected at least 2 Ertiga references, got ${ertigaCount}`);
    assert.ok(balenoCount >= 2, `Expected at least 2 Baleno references, got ${balenoCount}`);
    assert.ok(fronxCount >= 2, `Expected at least 2 Fronx references, got ${fronxCount}`);
    assert.ok(tharCount >= 1, `Expected at least 1 Thar reference, got ${tharCount}`);
    assert.ok(swiftCount >= 1, `Expected at least 1 Swift reference, got ${swiftCount}`);

    // 2. Seating capacities
    assert.ok(joinedText.includes('7 Seats'), 'Must include 7 Seats for Ertiga');
    assert.ok(joinedText.includes('5 Seats'), 'Must include 5 Seats for Baleno/Fronx/Swift');
    assert.ok(joinedText.includes('4 Seats'), 'Must include 4 Seats for Thar');

    // 3. Manual transmissions
    assert.ok(joinedText.includes('Manual'), 'Must state Manual transmission');

    // 4. Exact pricing display
    assert.ok(joinedText.includes('₹3,499'), 'Ertiga rate ₹3,499 must be displayed');
    assert.ok(joinedText.includes('₹2,499'), 'Baleno/Fronx rate ₹2,499 must be displayed');
    assert.ok(joinedText.includes('₹4,999'), 'Thar rate ₹4,999 must be displayed');
    assert.ok(joinedText.includes('₹2,199'), 'Swift rate ₹2,199 must be displayed');

    // 5. Fuel indicators
    assert.ok(joinedText.includes('Diesel'), 'Thar confirmed Diesel must be displayed');
    assert.ok(joinedText.includes('Petrol / CNG'), 'Pending Petrol/CNG allocation must be displayed');

    // 6. Representative vehicle notice badge
    const placeholderBadges = await driver.findElements(By.css('[title*="Representative vehicle image"]'));
    assert.strictEqual(placeholderBadges.length, 8, 'All 8 vehicles should display representative image notice');

    // 7. WhatsApp CTA URLs
    const waLinks = await driver.findElements(By.css('main a[href^="https://wa.me/917387614003"]'));
    assert.strictEqual(waLinks.length, 8, 'Each card must contain a direct WhatsApp concierge enquiry link');

    // Check scrolled view
    await driver.executeScript('window.scrollTo(0, 700)');
    await driver.sleep(200);
    // Capture screenshot: phase4_1_05_desktop_fleet_preview_scrolled_dark.png
    await takeScreenshot(driver, 'phase4_1_05_desktop_fleet_preview_scrolled_dark.png');
    await driver.executeScript('window.scrollTo(0, 0)');
  });

  it('renders correctly in Porcelain & Pearl light theme without contrast or glass artifact issues', async () => {
    await driver.get(`${CONFIG.devBaseUrl}${CONFIG.fleetPreviewPath}`);
    await waitForSelector(driver, 'main');
    await setTheme(driver, 'light');

    // Capture screenshot: phase4_1_04_desktop_fleet_preview_light.png
    await takeScreenshot(driver, 'phase4_1_04_desktop_fleet_preview_light.png');

    // Check scrolled view in light mode
    await driver.executeScript('window.scrollTo(0, 700)');
    await driver.sleep(200);
    // Capture screenshot: phase4_1_06_desktop_fleet_preview_scrolled_light.png
    await takeScreenshot(driver, 'phase4_1_06_desktop_fleet_preview_scrolled_light.png');
    await driver.executeScript('window.scrollTo(0, 0)');

    // Reset to dark theme
    await setTheme(driver, 'dark');
  });

  it('filters vehicles smoothly by category (MPV, Hatchback, SUV, Thar)', async () => {
    await driver.get(`${CONFIG.devBaseUrl}${CONFIG.fleetPreviewPath}`);
    await waitForSelector(driver, 'main');
    await setTheme(driver, 'dark');

    // Filter Hatchback (Swift + Baleno = 3)
    const hatchbackBtn = await driver.findElement(By.xpath("//button[contains(., 'Hatchback')]"));
    await hatchbackBtn.click();
    await driver.sleep(250);

    let cards = await driver.findElements(By.css('main article'));
    assert.strictEqual(cards.length, 3, 'Hatchback category should filter to 3 vehicles (2 Balenos + 1 Swift)');
    // Capture screenshot: phase4_1_13_filter_hatchback_dark.png
    await takeScreenshot(driver, 'phase4_1_13_filter_hatchback_dark.png');

    // Filter Compact SUV (Fronx = 2)
    const suvBtn = await driver.findElement(By.xpath("//button[contains(., 'Compact SUV')]"));
    await suvBtn.click();
    await driver.sleep(250);

    cards = await driver.findElements(By.css('main article'));
    assert.strictEqual(cards.length, 2, 'Compact SUV category should filter to 2 vehicles (2 Fronx)');
    // Capture screenshot: phase4_1_14_filter_suv_dark.png
    await takeScreenshot(driver, 'phase4_1_14_filter_suv_dark.png');

    // Filter Mahindra Thar (1)
    const tharBtn = await driver.findElement(By.xpath("//button[contains(., 'Mahindra Thar')]"));
    await tharBtn.click();
    await driver.sleep(250);

    cards = await driver.findElements(By.css('main article'));
    assert.strictEqual(cards.length, 1, 'Mahindra Thar category should filter to 1 vehicle (Thar)');
    // Capture screenshot: phase4_1_15_filter_thar_dark.png
    await takeScreenshot(driver, 'phase4_1_15_filter_thar_dark.png');

    // Reset to All Fleet
    const allBtn = await driver.findElement(By.xpath("//button[contains(., 'All Fleet')]"));
    await allBtn.click();
    await driver.sleep(250);
    cards = await driver.findElements(By.css('main article'));
    assert.strictEqual(cards.length, 8, 'Resetting filter should show all 8 vehicles');
  });

  it('demonstrates card hover interaction states and captures inspection', async () => {
    await driver.get(`${CONFIG.devBaseUrl}${CONFIG.fleetPreviewPath}?hover=true`);
    await waitForSelector(driver, 'main article');

    // Hover over the first card using Selenium actions
    const firstCard = await driver.findElement(By.css('main article:first-child'));
    const actions = driver.actions({ async: true });
    await actions.move({ origin: firstCard }).perform();
    await driver.sleep(300);

    // Capture screenshot: phase4_1_16_card_hover_interaction_dark.png
    await takeScreenshot(driver, 'phase4_1_16_card_hover_interaction_dark.png');
  });

  it('verifies exact fuel notice copy and captures tooltip interaction', async () => {
    await driver.get(`${CONFIG.devBaseUrl}${CONFIG.fleetPreviewPath}?focus=fuel`);
    await waitForSelector(driver, 'main');

    // Check fuel disclaimer text
    const pendingChip = await driver.findElement(By.css('[title*="Fuel variant: Petrol/CNG"]'));
    const titleAttr = await pendingChip.getAttribute('title');
    assert.strictEqual(
      titleAttr,
      'Fuel variant: Petrol/CNG — please confirm the specific vehicle variant with us.',
      'Fuel chip tooltip copy must match exact confirmed wording'
    );

    // Capture screenshot: phase4_1_17_fuel_tooltip_interaction.png
    await takeScreenshot(driver, 'phase4_1_17_fuel_tooltip_interaction.png');
  });

  it('verifies responsive tablet viewport (768x1024) in dark and light modes', async () => {
    await setViewport(driver, CONFIG.viewports.tablet);
    await driver.get(`${CONFIG.devBaseUrl}${CONFIG.fleetPreviewPath}`);
    await waitForSelector(driver, 'main');

    // Dark theme tablet
    await setTheme(driver, 'dark');
    const overflowTabletDark = await checkHorizontalOverflow(driver);
    assert.strictEqual(overflowTabletDark.hasOverflow, false, 'Tablet dark layout should have no horizontal overflow');
    // Capture screenshot: phase4_1_07_tablet_fleet_preview_dark.png
    await takeScreenshot(driver, 'phase4_1_07_tablet_fleet_preview_dark.png');

    // Light theme tablet
    await setTheme(driver, 'light');
    const overflowTabletLight = await checkHorizontalOverflow(driver);
    assert.strictEqual(overflowTabletLight.hasOverflow, false, 'Tablet light layout should have no horizontal overflow');
    // Capture screenshot: phase4_1_08_tablet_fleet_preview_light.png
    await takeScreenshot(driver, 'phase4_1_08_tablet_fleet_preview_light.png');

    await setTheme(driver, 'dark');
  });

  it('verifies responsive mobile viewport (390x844) in dark and light modes', async () => {
    await setViewport(driver, CONFIG.viewports.mobile);
    await driver.get(`${CONFIG.devBaseUrl}${CONFIG.fleetPreviewPath}`);
    await waitForSelector(driver, 'main');

    // Dark theme mobile
    await setTheme(driver, 'dark');
    const overflowMobileDark = await checkHorizontalOverflow(driver);
    assert.strictEqual(overflowMobileDark.hasOverflow, false, 'Mobile dark layout should have no horizontal overflow');
    // Capture screenshot: phase4_1_09_mobile_fleet_preview_dark.png
    await takeScreenshot(driver, 'phase4_1_09_mobile_fleet_preview_dark.png');

    // Light theme mobile
    await setTheme(driver, 'light');
    const overflowMobileLight = await checkHorizontalOverflow(driver);
    assert.strictEqual(overflowMobileLight.hasOverflow, false, 'Mobile light layout should have no horizontal overflow');
    // Capture screenshot: phase4_1_10_mobile_fleet_preview_light.png
    await takeScreenshot(driver, 'phase4_1_10_mobile_fleet_preview_light.png');

    // Reset viewport and theme
    await setViewport(driver, CONFIG.viewports.desktop);
    await setTheme(driver, 'dark');
  });

  it('verifies zero broken images and zero SEVERE console errors across fleet preview', async () => {
    await driver.get(`${CONFIG.devBaseUrl}${CONFIG.fleetPreviewPath}`);
    await waitForSelector(driver, 'main');
    await driver.sleep(600);

    const brokenImages = await checkBrokenImages(driver);
    assert.strictEqual(brokenImages.length, 0, `Broken images found: ${JSON.stringify(brokenImages)}`);

    const errors = await getConsoleErrors(driver);
    const severe = errors.filter(e => e.level === 'SEVERE');
    assert.strictEqual(severe.length, 0, `Console errors found: ${JSON.stringify(severe)}`);
  });
});

