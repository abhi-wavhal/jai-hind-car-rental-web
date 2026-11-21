import { describe, it, before, after } from 'node:test';
import assert from 'node:assert';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execSync } from 'node:child_process';
import { By, Key, until } from 'selenium-webdriver';
import { createDriver } from './browser.mjs';
import { CONFIG } from './config.mjs';
import { takeScreenshot, waitForSelector, setTheme, setViewport } from './helpers.mjs';
import { getConsoleErrors, checkHorizontalOverflow, checkBrokenImages, runAxeAudit } from './diagnostics.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..', '..');

describe('Phase 4.3.3 Multi-Angle Vehicle Photo Galleries & Lightbox E2E Suite', () => {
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

  // ==========================================================================
  // TEST 1: All 8 Vehicles Render In-Card Multi-Angle Galleries
  // ==========================================================================
  it('renders multi-angle photo galleries on all eight vehicles on Explore Cars', async () => {
    await setViewport(driver, CONFIG.viewports.desktop);
    await driver.get(`${CONFIG.devBaseUrl}/explore-cars`);
    await waitForSelector(driver, '#fleetGrid');
    await setTheme(driver, 'dark');

    const vehicleCards = await driver.findElements(By.css('[data-testid^="vehicle-gallery-"]'));
    assert.strictEqual(vehicleCards.length, 8, 'All 8 vehicles must render gallery components');

    const expectedVehicles = [
      { id: 'jh-ertiga-white-2026', screenshot: 'P433_GALLERY_ERTIGA_WHITE.png' },
      { id: 'jh-ertiga-black-2026', screenshot: 'P433_GALLERY_ERTIGA_BLACK.png' },
      { id: 'jh-baleno-black-2026', screenshot: 'P433_GALLERY_BALENO_BLACK.png' },
      { id: 'jh-baleno-white-2026', screenshot: 'P433_GALLERY_BALENO_WHITE.png' },
      { id: 'jh-fronx-white-2026', screenshot: 'P433_GALLERY_FRONX_WHITE.png' },
      { id: 'jh-fronx-black-2026', screenshot: 'P433_GALLERY_FRONX_BLACK.png' },
      { id: 'jh-thar-black-2023', screenshot: 'P433_GALLERY_THAR_BLACK.png' },
      { id: 'jh-swift-red-2022', screenshot: 'P433_GALLERY_SWIFT_RED.png' },
    ];

    for (const v of expectedVehicles) {
      const cardEl = await driver.findElement(By.css(`[data-testid="vehicle-gallery-${v.id}"]`));
      assert.ok(cardEl, `Gallery container for ${v.id} must exist`);

      // Verify counter badge shows 1 / 4
      const counterEl = await cardEl.findElement(By.css('[data-testid="gallery-counter-badge"]'));
      const counterText = await counterEl.getText();
      assert.match(counterText, /1\s*\/\s*4/, `Vehicle ${v.id} should show photo 1 of 4`);

      // Verify angle badge
      const angleEl = await cardEl.findElement(By.css('[data-testid="gallery-angle-badge"]'));
      const angleText = await angleEl.getText();
      assert.ok(angleText.length > 0, `Vehicle ${v.id} angle badge must have descriptive label`);

      // Scroll into view & capture individual vehicle gallery screenshot
      await driver.executeScript('arguments[0].scrollIntoView({ behavior: "instant", block: "center" });', cardEl);
      await driver.sleep(150);
      await takeScreenshot(driver, v.screenshot);
    }
  });

  // ==========================================================================
  // TEST 2: In-Card Interactive Navigation (Next, Prev, Dot Indicators)
  // ==========================================================================
  it('allows interactive photo navigation within vehicle card via arrows and dots', async () => {
    await driver.get(`${CONFIG.devBaseUrl}/explore-cars`);
    await waitForSelector(driver, '#fleetGrid');

    const firstCard = await driver.findElement(By.css('[data-testid="vehicle-gallery-jh-ertiga-white-2026"]'));
    await driver.executeScript('arguments[0].scrollIntoView({ behavior: "instant", block: "center" });', firstCard);

    // Initial state: 1 / 4, Front Three-Quarter
    const counterBadge = await firstCard.findElement(By.css('[data-testid="gallery-counter-badge"]'));
    const angleBadge = await firstCard.findElement(By.css('[data-testid="gallery-angle-badge"]'));

    assert.strictEqual(await counterBadge.getText(), '1 / 4');
    assert.strictEqual(await angleBadge.getText(), 'Front Three-Quarter');

    // Click Next Arrow -> 2 / 4, Left-Side Profile
    const nextBtn = await firstCard.findElement(By.css('[data-testid="gallery-next-btn"]'));
    await driver.executeScript('arguments[0].click();', nextBtn);
    await driver.sleep(150);

    assert.strictEqual(await counterBadge.getText(), '2 / 4');
    assert.strictEqual(await angleBadge.getText(), 'Left-Side Profile');

    // Click Dot 3 -> 3 / 4, Rear Three-Quarter
    const dot3 = await firstCard.findElement(By.css('[data-testid="gallery-dot-2"]'));
    await dot3.click();
    await driver.sleep(150);

    assert.strictEqual(await counterBadge.getText(), '3 / 4');
    assert.strictEqual(await angleBadge.getText(), 'Rear Three-Quarter');

    // Click Dot 4 -> 4 / 4, Right-Side Profile
    const dot4 = await firstCard.findElement(By.css('[data-testid="gallery-dot-3"]'));
    await dot4.click();
    await driver.sleep(150);

    assert.strictEqual(await counterBadge.getText(), '4 / 4');
    assert.strictEqual(await angleBadge.getText(), 'Right-Side Profile');

    // Click Prev Arrow -> back to 3 / 4
    const prevBtn = await firstCard.findElement(By.css('[data-testid="gallery-prev-btn"]'));
    await driver.executeScript('arguments[0].click();', prevBtn);
    await driver.sleep(150);

    assert.strictEqual(await counterBadge.getText(), '3 / 4');
  });

  // ==========================================================================
  // TEST 3: Customer Lightbox Modal Viewer Lifecycle & Interactions
  // ==========================================================================
  it('opens and navigates the full Lightbox viewer, supporting Escape, thumbnails and close button', async () => {
    await driver.get(`${CONFIG.devBaseUrl}/explore-cars`);
    await waitForSelector(driver, '#fleetGrid');

    const firstCard = await driver.findElement(By.css('[data-testid="vehicle-gallery-jh-ertiga-white-2026"]'));
    await driver.executeScript('arguments[0].scrollIntoView({ behavior: "instant", block: "center" });', firstCard);

    // 1. Open Lightbox via "4 Photos" button
    const viewAllBtn = await firstCard.findElement(By.css('[data-testid="view-all-photos-btn"]'));
    await viewAllBtn.click();
    await waitForSelector(driver, '[data-testid="vehicle-lightbox-modal"]');

    // 2. Verify Lightbox content
    const modalTitle = await driver.findElement(By.css('[id^="lightbox-title-"]')).getText();
    assert.strictEqual(modalTitle, 'Maruti Suzuki Ertiga');

    // Verify body scroll is locked
    const overflowStyle = await driver.executeScript('return document.body.style.overflow;');
    assert.strictEqual(overflowStyle, 'hidden', 'Body scroll must be locked when lightbox is open');

    // Take Desktop Lightbox screenshot
    await takeScreenshot(driver, 'P433_GALLERY_LIGHTBOX_DESKTOP.png');

    // 3. Click Lightbox Next Button
    const lightboxNext = await driver.findElement(By.css('[data-testid="lightbox-next-btn"]'));
    await lightboxNext.click();
    await driver.sleep(150);

    const counterPill = await driver.findElement(By.css('[data-testid="lightbox-counter-pill"]'));
    assert.strictEqual(await counterPill.getText(), '2 / 4');

    // 4. Click Thumbnail 3 in strip
    const thumb3 = await driver.findElement(By.css('[data-testid="lightbox-thumb-2"]'));
    await thumb3.click();
    await driver.sleep(150);

    assert.strictEqual(await counterPill.getText(), '3 / 4');
    await takeScreenshot(driver, 'P433_GALLERY_THUMBNAIL_INTERACTION.png');

    // 5. Test Escape key dismissal
    await driver.actions().sendKeys(Key.ESCAPE).perform();
    await driver.sleep(250);

    const openModals = await driver.findElements(By.css('[data-testid="vehicle-lightbox-modal"]'));
    assert.strictEqual(openModals.length, 0, 'Lightbox modal must close on Escape key');

    // Verify body scroll unlocked
    const restoredOverflow = await driver.executeScript('return document.body.style.overflow;');
    assert.strictEqual(restoredOverflow, '', 'Body scroll must be restored when lightbox is closed');

    // 6. Test opening via clicking main card image and closing via Close Button
    const mainImgWrapper = await firstCard.findElement(By.css('[data-testid="gallery-main-image"]'));
    await mainImgWrapper.click();
    await waitForSelector(driver, '[data-testid="vehicle-lightbox-modal"]');

    const closeBtn = await driver.findElement(By.css('[data-testid="lightbox-close-btn"]'));
    await closeBtn.click();
    await driver.sleep(250);

    const closedModals = await driver.findElements(By.css('[data-testid="vehicle-lightbox-modal"]'));
    assert.strictEqual(closedModals.length, 0, 'Lightbox modal must close on Close button click');
  });

  // ==========================================================================
  // TEST 4: Dual Theme Consistency (Obsidian Dark & Porcelain Light)
  // ==========================================================================
  it('renders galleries with visual fidelity in both Dark and Light themes', async () => {
    await setViewport(driver, CONFIG.viewports.desktop);
    await driver.get(`${CONFIG.devBaseUrl}/explore-cars`);
    await waitForSelector(driver, '#fleetGrid');

    // Dark Theme
    await setTheme(driver, 'dark');
    await driver.sleep(200);
    await takeScreenshot(driver, 'P433_GALLERY_DARK_THEME.png');

    // Light Theme
    await setTheme(driver, 'light');
    await driver.sleep(200);
    await takeScreenshot(driver, 'P433_GALLERY_LIGHT_THEME.png');

    // Revert to Dark
    await setTheme(driver, 'dark');
  });

  // ==========================================================================
  // TEST 5: Responsive Layouts & Zero Horizontal Overflow (6 Viewports)
  // ==========================================================================
  it('verifies responsive layout with zero horizontal overflow across 6 viewports', async () => {
    const testViewports = [
      { name: '1440px Desktop', width: 1440, height: 900 },
      { name: '1280px Small Desktop', width: 1280, height: 800 },
      { name: '768px Tablet', width: 768, height: 1024 },
      { name: '430px Large Mobile', width: 430, height: 932 },
      { name: '390px Standard Mobile', width: 390, height: 844 },
      { name: '360px Compact Mobile', width: 360, height: 780 },
    ];

    await driver.get(`${CONFIG.devBaseUrl}/explore-cars`);
    await waitForSelector(driver, '#fleetGrid');

    for (const vp of testViewports) {
      await setViewport(driver, vp);
      await driver.sleep(200);

      const overflow = await checkHorizontalOverflow(driver);
      assert.strictEqual(
        overflow.hasOverflow,
        false,
        `Zero horizontal overflow required on ${vp.name} (scrollWidth: ${overflow.scrollWidth}, clientWidth: ${overflow.clientWidth})`
      );

      if (vp.width === 390) {
        await takeScreenshot(driver, 'P433_GALLERY_MOBILE_390.png');

        // Open Lightbox on mobile to capture mobile lightbox view
        const firstCard = await driver.findElement(By.css('[data-testid="vehicle-gallery-jh-ertiga-white-2026"]'));
        const viewAllBtn = await firstCard.findElement(By.css('[data-testid="view-all-photos-btn"]'));
        await viewAllBtn.click();
        await waitForSelector(driver, '[data-testid="vehicle-lightbox-modal"]');
        await driver.sleep(150);
        await takeScreenshot(driver, 'P433_GALLERY_LIGHTBOX_MOBILE.png');

        // Close lightbox
        const closeBtn = await driver.findElement(By.css('[data-testid="lightbox-close-btn"]'));
        await closeBtn.click();
        await driver.sleep(200);
      } else if (vp.width === 360) {
        await takeScreenshot(driver, 'P433_GALLERY_MOBILE_360.png');
      }
    }
  });

  // ==========================================================================
  // TEST 6: Automated Owner Photo Intake & Validation Tooling Workflow
  // ==========================================================================
  it('validates automated owner photo sync, manifest generation, and quality gates', async () => {
    // 1. Run photos:validate on baseline -> must pass
    const validateCmd = 'node scripts/photos-validate.mjs';
    const validateOut = execSync(validateCmd, { cwd: rootDir, encoding: 'utf-8' });
    assert.match(validateOut, /ALL QUALITY GATES PASSED/i, 'Baseline photo validation must pass');

    // 2. Test intake workflow: add a 5th photo fixture to swift-red
    const swiftDir = path.join(rootDir, 'public', 'images', 'vehicles', 'swift-red');
    const fixturePath = path.join(swiftDir, '05-cabin.webp');
    // Copy existing photo as fixture
    const srcPhoto = path.join(swiftDir, '01-front-three-quarter.webp');
    fs.copyFileSync(srcPhoto, fixturePath);

    try {
      // Run sync
      const syncOut = execSync('node scripts/photos-sync.mjs', { cwd: rootDir, encoding: 'utf-8' });
      assert.match(syncOut, /5 photos synced/i, 'Swift Red should now report 5 photos synced');

      // Verify manifest was updated
      const manifestPath = path.join(rootDir, 'src', 'data', 'vehicleGalleryManifest.json');
      const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf-8'));
      assert.strictEqual(manifest.vehicles['jh-swift-red-2022'].imageCount, 5, 'Manifest must reflect 5 photos');

      // Validate passes with 5 photos
      const validate5Out = execSync(validateCmd, { cwd: rootDir, encoding: 'utf-8' });
      assert.match(validate5Out, /ALL QUALITY GATES PASSED/i, 'Validation with 5 photos must pass');
    } finally {
      // Clean up fixture and restore 4 photos
      if (fs.existsSync(fixturePath)) {
        fs.unlinkSync(fixturePath);
      }
      execSync('node scripts/photos-sync.mjs', { cwd: rootDir, encoding: 'utf-8' });
    }

    // Verify restored state
    const restoredManifest = JSON.parse(
      fs.readFileSync(path.join(rootDir, 'src', 'data', 'vehicleGalleryManifest.json'), 'utf-8')
    );
    assert.strictEqual(restoredManifest.vehicles['jh-swift-red-2022'].imageCount, 4);
  });

  // ==========================================================================
  // TEST 7: Accessibility (Axe-Core), Broken Images & Console Integrity
  // ==========================================================================
  it('guarantees zero broken images, zero console errors, and WCAG AA compliance', async () => {
    await setViewport(driver, CONFIG.viewports.desktop);
    await driver.get(`${CONFIG.devBaseUrl}/explore-cars`);
    await waitForSelector(driver, '#fleetGrid');

    // 1. Broken images check
    const broken = await checkBrokenImages(driver);
    assert.strictEqual(broken.length, 0, `Zero broken images allowed. Found: ${JSON.stringify(broken)}`);

    // 2. Console errors check
    const consoleErrors = await getConsoleErrors(driver);
    assert.strictEqual(consoleErrors.length, 0, `Zero console errors allowed. Found: ${JSON.stringify(consoleErrors)}`);

    // 3. Accessibility audit on Explore Cars page
    const pageAxe = await runAxeAudit(driver);
    const criticalPage = pageAxe.violations.filter((v) => v.impact === 'critical' || v.impact === 'serious');
    assert.strictEqual(
      criticalPage.length,
      0,
      `Zero critical accessibility violations on Explore Cars. Violations: ${JSON.stringify(criticalPage)}`
    );

    // 4. Accessibility audit with Lightbox modal open
    const firstCard = await driver.findElement(By.css('[data-testid="vehicle-gallery-jh-ertiga-white-2026"]'));
    const viewAllBtn = await firstCard.findElement(By.css('[data-testid="view-all-photos-btn"]'));
    await viewAllBtn.click();
    await waitForSelector(driver, '[data-testid="vehicle-lightbox-modal"]');
    await driver.sleep(200);

    const lightboxAxe = await runAxeAudit(driver);
    const criticalLightbox = lightboxAxe.violations.filter((v) => v.impact === 'critical' || v.impact === 'serious');
    assert.strictEqual(
      criticalLightbox.length,
      0,
      `Zero critical accessibility violations on Lightbox Modal. Violations: ${JSON.stringify(criticalLightbox)}`
    );

    // Close lightbox
    await driver.actions().sendKeys(Key.ESCAPE).perform();
    await driver.sleep(200);
  });
});
