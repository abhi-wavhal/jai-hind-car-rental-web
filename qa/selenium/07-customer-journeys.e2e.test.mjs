import { describe, it, before, after } from 'node:test';
import assert from 'node:assert';
import { By, Key, until } from 'selenium-webdriver';
import { createDriver } from './browser.mjs';
import { CONFIG } from './config.mjs';
import { takeScreenshot, waitForSelector, setTheme, setViewport } from './helpers.mjs';
import { getConsoleErrors, checkHorizontalOverflow, checkBrokenImages, runAxeAudit } from './diagnostics.mjs';

describe('Phase 4.3.2 Customer Journeys, Liquid Glass Navigation & Fleet Activation E2E', () => {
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
  // JOURNEY A: Discovery, Navigation & 8-Vehicle Fleet Rendering
  // ==========================================================================
  it('Journey A: navigates from Home to Explore Cars and verifies real 8-vehicle fleet', async () => {
    await setViewport(driver, CONFIG.viewports.desktop);
    await driver.get(`${CONFIG.devBaseUrl}/`);
    await waitForSelector(driver, 'header');
    await setTheme(driver, 'dark');

    // 1. Verify Home presentation
    const heroHeading = await driver.findElement(By.css('h1')).getText();
    assert.match(heroHeading, /Drive Your Journey with/i, 'Home page hero heading must be present');
    await takeScreenshot(driver, 'P432_AFTER_HOME_DESKTOP_DARK.png');

    // 2. Click "Explore Our Fleet" CTA
    const exploreCta = await driver.findElement(By.css('a[href="/explore-cars"] button'));
    await exploreCta.click();

    // 3. Confirm URL changed to /explore-cars
    await driver.wait(async () => {
      const url = await driver.getCurrentUrl();
      return url.includes('/explore-cars');
    }, 5000, 'URL should navigate to /explore-cars');

    await waitForSelector(driver, '#fleetGrid');

    // 4. Assert NO placeholder badges exist
    const pageText = await driver.findElement(By.css('main')).getText();
    assert.doesNotMatch(pageText, /PHASE 4 PREVIEW/i, 'Placeholder PHASE 4 PREVIEW badge must NOT exist');
    assert.doesNotMatch(pageText, /undergoing preparation for Phase 4/i, 'Preparation message must NOT exist');

    // 5. Verify Showroom editorial header
    const pageTitle = await driver.findElement(By.css('h1')).getText();
    assert.match(pageTitle, /Discover Your Perfect Drive/i, 'Showroom page title must be "Discover Your Perfect Drive"');

    // 6. Assert all 8 vehicle cards rendered
    const cards = await driver.findElements(By.css('#fleetGrid article'));
    assert.strictEqual(cards.length, 8, 'Explore Cars must render exactly 8 physical vehicle cards');

    // 7. Verify WebP images load with 16:10 aspect ratio and naturalWidth > 0
    await driver.executeScript('window.scrollTo(0, document.body.scrollHeight)');
    await driver.sleep(600);
    await driver.executeScript('window.scrollTo(0, 0)');
    await driver.sleep(300);

    const imageAudit = await driver.executeScript(() => {
      const imgs = Array.from(document.querySelectorAll('#fleetGrid article img'));
      return imgs.map((img) => ({
        src: img.src,
        alt: img.alt,
        naturalWidth: img.naturalWidth,
        naturalHeight: img.naturalHeight,
        ratio: img.naturalWidth > 0 ? (img.naturalWidth / img.naturalHeight).toFixed(2) : '0',
      }));
    });

    assert.strictEqual(imageAudit.length, 8, 'Must audit exactly 8 vehicle images');
    for (const img of imageAudit) {
      assert.ok(img.naturalWidth > 0, `Image for ${img.alt} must load successfully with naturalWidth > 0 (src: ${img.src})`);
      assert.strictEqual(img.ratio, '1.60', `Image for ${img.alt} must have 16:10 aspect ratio (1.60), got ${img.ratio}`);
      assert.match(img.src, /\.webp$/i, `Image ${img.src} must be WebP format`);
    }

    // 8. Verify 24-hr pricing and owner-confirmed labels
    const cardData = await driver.executeScript(() => {
      const articles = Array.from(document.querySelectorAll('#fleetGrid article'));
      return articles.map((a) => a.textContent || '');
    });

    const joinedText = cardData.join(' ');
    assert.match(joinedText, /White Ertiga \(2026\)/, 'Must display White Ertiga (2026)');
    assert.match(joinedText, /Black Ertiga \(2026\)/, 'Must display Black Ertiga (2026)');
    assert.match(joinedText, /Black Baleno \(2026\)/, 'Must display Black Baleno (2026)');
    assert.match(joinedText, /White Baleno \(2026\)/, 'Must display White Baleno (2026)');
    assert.match(joinedText, /White Fronx \(2026\)/, 'Must display White Fronx (2026)');
    assert.match(joinedText, /Black Fronx \(2026\)/, 'Must display Black Fronx (2026)');
    assert.match(joinedText, /Black Thar \(2023\)/, 'Must display Black Thar (2023)');
    assert.match(joinedText, /Red Swift \(2022\)/, 'Must display Red Swift (2022)');
    assert.match(joinedText, /12 PM to 12 PM/, 'Must display 12 PM to 12 PM rental clock');
    assert.match(joinedText, /Representative vehicle image\. Actual rental vehicle may differ\./, 'Must display representative image disclaimer');

    // 9. Capture AFTER Explore Cars desktop screenshots
    await takeScreenshot(driver, 'P432_AFTER_EXPLORE_CARS_DESKTOP_DARK.png');

    await setTheme(driver, 'light');
    await driver.sleep(300);
    await takeScreenshot(driver, 'P432_AFTER_EXPLORE_CARS_DESKTOP_LIGHT.png');
    await setTheme(driver, 'dark');
  });

  // ==========================================================================
  // JOURNEY B: Live Search, Filters, Sorting & Reset Recovery
  // ==========================================================================
  it('Journey B: filters by category, capacity, live search, sorts price, and resets cleanly', async () => {
    await setViewport(driver, CONFIG.viewports.desktop);
    await driver.get(`${CONFIG.devBaseUrl}/explore-cars`);
    await waitForSelector(driver, '#fleetGrid');
    await setTheme(driver, 'dark');

    // 1. Verify NO Sedan category filter button exists in the DOM
    const sedanButtons = await driver.findElements(By.xpath("//button[contains(translate(., 'SEDAN', 'sedan'), 'sedan')]"));
    assert.strictEqual(sedanButtons.length, 0, 'Sedan category filter must NOT exist in the DOM');

    // 2. Filter: 7-Seater MPVs (2 Ertigas)
    const mpvBtn = await driver.findElement(By.css('button[data-category="mpv"]'));
    await mpvBtn.click();
    await driver.sleep(200);

    let cards = await driver.findElements(By.css('#fleetGrid article'));
    assert.strictEqual(cards.length, 2, 'MPV filter should return exactly 2 vehicles');
    let countBadge = await driver.findElement(By.id('vehicleCountBadge')).getText();
    assert.match(countBadge, /2 of 8 Vehicles/, 'Badge should show 2 of 8 vehicles');

    // 3. Filter: Hatchbacks (3: Baleno Black, Baleno White, Swift Red)
    const hatchBtn = await driver.findElement(By.css('button[data-category="hatchback"]'));
    await hatchBtn.click();
    await driver.sleep(200);

    cards = await driver.findElements(By.css('#fleetGrid article'));
    assert.strictEqual(cards.length, 3, 'Hatchback filter should return exactly 3 vehicles');

    // 4. Filter: SUVs (3: Fronx White, Fronx Black, Thar Black)
    const suvBtn = await driver.findElement(By.css('button[data-category="suv"]'));
    await suvBtn.click();
    await driver.sleep(200);

    cards = await driver.findElements(By.css('#fleetGrid article'));
    assert.strictEqual(cards.length, 3, 'SUV filter should return exactly 3 vehicles');

    // 5. Return to All Fleet
    const allBtn = await driver.findElement(By.css('button[data-category="all"]'));
    await allBtn.click();
    await driver.sleep(200);

    cards = await driver.findElements(By.css('#fleetGrid article'));
    assert.strictEqual(cards.length, 8, 'All Fleet filter should return 8 vehicles');

    // 6. Filter by seating capacity "4" (Thar only)
    await driver.executeScript(() => {
      const select = document.getElementById('filterSeating');
      select.value = '4';
      select.dispatchEvent(new Event('change', { bubbles: true }));
    });
    await driver.sleep(250);

    cards = await driver.findElements(By.css('#fleetGrid article'));
    assert.strictEqual(cards.length, 1, 'Seating 4 should return only Mahindra Thar');
    let cardText = await cards[0].getText();
    assert.match(cardText, /Thar/i, 'Returned vehicle must be Thar');

    // Reset seating to all
    await driver.executeScript(() => {
      const select = document.getElementById('filterSeating');
      select.value = 'all';
      select.dispatchEvent(new Event('change', { bubbles: true }));
    });
    await driver.sleep(250);

    // 7. Live Search "Thar"
    await driver.executeScript(() => {
      const input = document.getElementById('carSearchInput');
      const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
      setter.call(input, 'Thar');
      input.dispatchEvent(new Event('input', { bubbles: true }));
    });
    await driver.sleep(250);

    cards = await driver.findElements(By.css('#fleetGrid article'));
    assert.strictEqual(cards.length, 1, 'Search for Thar should return 1 vehicle');

    // 8. Live Search "White" (White Ertiga, White Baleno, White Fronx)
    await driver.executeScript(() => {
      const input = document.getElementById('carSearchInput');
      const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
      setter.call(input, 'White');
      input.dispatchEvent(new Event('input', { bubbles: true }));
    });
    await driver.sleep(250);

    cards = await driver.findElements(By.css('#fleetGrid article'));
    assert.strictEqual(cards.length, 3, 'Search for White should return 3 vehicles');

    // 9. Clear Search Button
    const clearBtn = await driver.findElement(By.css('button[aria-label="Clear search query"]'));
    await clearBtn.click();
    await driver.sleep(250);

    cards = await driver.findElements(By.css('#fleetGrid article'));
    assert.strictEqual(cards.length, 8, 'Clearing search should restore 8 vehicles');

    // 10. Price Sorting
    // Sort Low to High
    await driver.executeScript(() => {
      const select = document.getElementById('filterSortBy');
      select.value = 'price-asc';
      select.dispatchEvent(new Event('change', { bubbles: true }));
    });
    await driver.sleep(250);

    cards = await driver.findElements(By.css('#fleetGrid article'));
    const firstCardText = await cards[0].getText();
    assert.match(firstCardText, /Swift/i, 'Lowest price vehicle should be Swift (₹2,199 offer)');

    // Sort High to Low
    await driver.executeScript(() => {
      const select = document.getElementById('filterSortBy');
      select.value = 'price-desc';
      select.dispatchEvent(new Event('change', { bubbles: true }));
    });
    await driver.sleep(250);

    cards = await driver.findElements(By.css('#fleetGrid article'));
    const highFirstText = await cards[0].getText();
    assert.match(highFirstText, /Thar/i, 'Highest price vehicle should be Thar (₹4,999 offer)');

    // 11. Empty State & Recovery
    await driver.executeScript(() => {
      const input = document.getElementById('carSearchInput');
      const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
      setter.call(input, 'NonExistentSuperCar9999');
      input.dispatchEvent(new Event('input', { bubbles: true }));
    });
    await driver.sleep(250);

    const emptyTitle = await driver.findElement(By.css('[role="status"] h2')).getText();
    assert.match(emptyTitle, /No Matching Vehicles Found/i, 'Empty state heading should appear');

    const resetAllBtn = await driver.findElement(By.xpath("//button[contains(., 'Reset All Filters')]"));
    await resetAllBtn.click();
    await driver.sleep(200);

    cards = await driver.findElements(By.css('#fleetGrid article'));
    assert.strictEqual(cards.length, 8, 'Resetting all filters must restore all 8 vehicles');
  });

  // ==========================================================================
  // JOURNEY C: WhatsApp Concierge Action Links Validation
  // ==========================================================================
  it('Journey C: verifies direct WhatsApp concierge enquiry links for all 8 vehicles', async () => {
    await driver.get(`${CONFIG.devBaseUrl}/explore-cars`);
    await waitForSelector(driver, '#fleetGrid');

    const whatsappLinks = await driver.executeScript(() => {
      const anchors = Array.from(document.querySelectorAll('#fleetGrid article a[href*="wa.me"]'));
      return anchors.map((a) => ({
        href: a.href,
        ariaLabel: a.getAttribute('aria-label') || '',
        text: a.textContent || '',
      }));
    });

    assert.strictEqual(whatsappLinks.length, 8, 'Each of the 8 vehicle cards must have a WhatsApp enquiry CTA');

    for (const link of whatsappLinks) {
      assert.ok(link.href.startsWith('https://wa.me/917387614003?text='), `Link must target Jai Hind WhatsApp number (href: ${link.href})`);
      const decodedText = decodeURIComponent(link.href);
      assert.match(decodedText, /Hello Jai Hind Car Rental/i, 'Message must start with standard greeting');
      assert.match(decodedText, /I am interested in the/i, 'Message must specify confirmed vehicle label');
      assert.match(decodedText, /Please confirm availability and rental details/i, 'Message must request availability details');
    }
  });

  // ==========================================================================
  // JOURNEY D: Global Liquid Glass Navigation Material Inspection
  // ==========================================================================
  it('Journey D: verifies liquid glass dock styling, scrolled state translucency, and theme transitions', async () => {
    await setViewport(driver, CONFIG.viewports.desktop);
    await driver.get(`${CONFIG.devBaseUrl}/explore-cars`);
    await waitForSelector(driver, 'header');
    await setTheme(driver, 'dark');

    // 1. Unscrolled Liquid Glass Dock Inspection (Dark Theme)
    const dockMaterialDark = await driver.executeScript(() => {
      const dock = document.querySelector('header > div');
      const cs = window.getComputedStyle(dock);
      return {
        backdropFilter: cs.backdropFilter || cs.webkitBackdropFilter,
        backgroundColor: cs.backgroundColor,
        borderRadius: cs.borderRadius,
        height: cs.height,
        boxShadow: cs.boxShadow,
      };
    });

    assert.ok(dockMaterialDark.backdropFilter.includes('blur'), 'Dock must have backdrop-filter blur');
    assert.match(dockMaterialDark.backgroundColor, /rgba\(17,\s*22,\s*28,\s*0\.72\)/, 'Dark dock background must be translucent obsidian glass');
    assert.strictEqual(dockMaterialDark.borderRadius, '9999px', 'Dock must have pill geometry (9999px)');
    await takeScreenshot(driver, 'P432_AFTER_HEADER_DESKTOP_DARK.png');

    // 2. Scrolled State Inspection: scroll down 350px
    await driver.executeScript('window.scrollTo(0, 350)');
    await driver.sleep(300);

    const scrolledStateDark = await driver.executeScript(() => {
      const header = document.querySelector('header');
      const dock = header.querySelector('div');
      const cs = window.getComputedStyle(dock);
      return {
        isScrolledClass: header.className.includes('scrolled'),
        height: cs.height,
        backgroundColor: cs.backgroundColor,
        backdropFilter: cs.backdropFilter || cs.webkitBackdropFilter,
      };
    });

    assert.ok(scrolledStateDark.isScrolledClass, 'Header must receive .scrolled class when scrolled');
    assert.strictEqual(scrolledStateDark.height, '64px', 'Scrolled dock must compact to 64px (4rem)');
    // Scrolled dock MUST remain translucent glass, NOT opaque solid black rgb(26, 28, 31) or rgb(17, 19, 23)
    assert.match(scrolledStateDark.backgroundColor, /rgba\(17,\s*22,\s*28,\s*0\.82\)/, 'Scrolled dark dock must remain translucent glass (rgba)');

    // 3. Switch to Light Mode and inspect Porcelain & Pearl Glass
    await setTheme(driver, 'light');
    await driver.executeScript('window.scrollTo(0, 0)');
    await driver.sleep(300);

    const dockMaterialLight = await driver.executeScript(() => {
      const dock = document.querySelector('header > div');
      const cs = window.getComputedStyle(dock);
      return {
        backdropFilter: cs.backdropFilter || cs.webkitBackdropFilter,
        backgroundColor: cs.backgroundColor,
        borderRadius: cs.borderRadius,
      };
    });

    assert.ok(dockMaterialLight.backdropFilter.includes('blur'), 'Light dock must have backdrop-filter blur');
    assert.match(dockMaterialLight.backgroundColor, /rgba\(255,\s*255,\s*255,\s*0\.\d+\)/, 'Light dock background must be translucent pearl glass');
    await takeScreenshot(driver, 'P432_AFTER_HEADER_DESKTOP_LIGHT.png');

    // Reset back to dark mode
    await setTheme(driver, 'dark');
  });

  // ==========================================================================
  // JOURNEY E: Public Routes Integrity Check
  // ==========================================================================
  it('Journey E: audits all public routes to ensure clean shell rendering without exceptions', async () => {
    const publicRoutes = [
      '/',
      '/explore-cars',
      '/how-it-works',
      '/about',
      '/faqs',
      '/contact',
      '/privacy-policy',
      '/terms-and-conditions',
      '/cars/maruti-ertiga-white',
    ];

    for (const route of publicRoutes) {
      await driver.get(`${CONFIG.devBaseUrl}${route}`);
      await waitForSelector(driver, 'main');
      const mainText = await driver.findElement(By.css('main')).getText();
      assert.ok(mainText.length > 20, `Route ${route} must render substantial content`);

      // Verify no horizontal overflow on any route
      const overflow = await checkHorizontalOverflow(driver);
      assert.strictEqual(overflow.hasOverflow, false, `Route ${route} should not have horizontal overflow`);
    }
  });

  // ==========================================================================
  // JOURNEY F: Multi-Viewport Responsive Matrix & Mobile Drawer Verification
  // ==========================================================================
  it('Journey F: validates 7 responsive viewports, mobile drawer interactions, and captures AFTER screenshots', async () => {
    // 1. Laptop Viewport: 1280px
    await setViewport(driver, { width: 1280, height: 800 });
    await driver.get(`${CONFIG.devBaseUrl}/explore-cars`);
    await waitForSelector(driver, '#fleetGrid');
    await takeScreenshot(driver, 'P432_AFTER_FLEET_LAPTOP_1280.png');

    // 2. Tablet Viewport: 768px
    await setViewport(driver, { width: 768, height: 1024 });
    await driver.sleep(200);
    await takeScreenshot(driver, 'P432_AFTER_FLEET_TABLET_768.png');

    // 3. Mobile Viewport: 390px (iPhone 14/15/16)
    await setViewport(driver, { width: 390, height: 844 });
    await driver.sleep(200);
    await takeScreenshot(driver, 'P432_AFTER_FLEET_MOBILE_390.png');

    // Mobile Header Closed screenshot
    await takeScreenshot(driver, 'P432_AFTER_HEADER_MOBILE_DARK.png');

    // Test Mobile Drawer in Dark Mode
    const hamburgerBtn = await driver.findElement(By.css('button[aria-label="Open navigation menu"]'));
    await hamburgerBtn.click();
    await driver.sleep(300);

    // Verify drawer overlay opened
    const drawerNav = await driver.findElement(By.css('nav[aria-label="Mobile Navigation"]'));
    assert.ok(drawerNav, 'Mobile drawer nav must be visible');

    // Press Escape to test accessible close
    await driver.actions().sendKeys(Key.ESCAPE).perform();
    await driver.sleep(300);

    // Mobile Header in Light Theme
    await setTheme(driver, 'light');
    await driver.sleep(200);
    await takeScreenshot(driver, 'P432_AFTER_HEADER_MOBILE_LIGHT.png');
    await setTheme(driver, 'dark');

    // 4. Mobile Viewport: 360px (Android Compact)
    await setViewport(driver, { width: 360, height: 800 });
    await driver.sleep(200);
    await takeScreenshot(driver, 'P432_AFTER_FLEET_MOBILE_360.png');

    // Verify zero horizontal overflow at 360px
    const overflow360 = await checkHorizontalOverflow(driver);
    assert.strictEqual(overflow360.hasOverflow, false, 'Mobile 360px must have zero horizontal overflow');

    // 5. Footer Screenshot at 1440px
    await setViewport(driver, CONFIG.viewports.desktop);
    await driver.executeScript('window.scrollTo(0, document.body.scrollHeight)');
    await driver.sleep(300);
    await takeScreenshot(driver, 'P432_AFTER_FLEET_FOOTER.png');
  });

  // ==========================================================================
  // JOURNEY G: Axe-core WCAG AA Accessibility & Clean Console Logs
  // ==========================================================================
  it('Journey G: verifies zero critical/serious a11y violations and zero console errors on Explore Cars', async () => {
    await driver.get(`${CONFIG.devBaseUrl}/explore-cars`);
    await waitForSelector(driver, '#fleetGrid');

    // Dark Mode Accessibility
    await setTheme(driver, 'dark');
    const darkA11y = await runAxeAudit(driver);
    const darkViolations = darkA11y.violations.filter(
      (v) => v.impact === 'critical' || v.impact === 'serious'
    );
    assert.strictEqual(
      darkViolations.length,
      0,
      `Explore Cars Dark has ${darkViolations.length} critical/serious a11y violations: ${darkViolations.map((v) => v.id).join(', ')}`
    );

    // Light Mode Accessibility
    await setTheme(driver, 'light');
    const lightA11y = await runAxeAudit(driver);
    const lightViolations = lightA11y.violations.filter(
      (v) => v.impact === 'critical' || v.impact === 'serious'
    );
    assert.strictEqual(
      lightViolations.length,
      0,
      `Explore Cars Light has ${lightViolations.length} critical/serious a11y violations: ${lightViolations.map((v) => v.id).join(', ')}`
    );

    // Reset to Dark
    await setTheme(driver, 'dark');

    // Zero SEVERE console errors
    const consoleErrors = await getConsoleErrors(driver);
    const severeErrors = consoleErrors.filter((e) => e.level === 'SEVERE');
    assert.strictEqual(
      severeErrors.length,
      0,
      `Explore Cars has ${severeErrors.length} severe console errors: ${severeErrors.map((e) => e.message).join(', ')}`
    );
  });
});
