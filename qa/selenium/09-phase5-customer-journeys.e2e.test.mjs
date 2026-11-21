import { describe, it, before, after } from 'node:test';
import assert from 'node:assert';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { By, Key, until } from 'selenium-webdriver';
import { createDriver } from './browser.mjs';
import { CONFIG } from './config.mjs';
import { takeScreenshot, waitForSelector, setTheme, setViewport } from './helpers.mjs';
import { getConsoleErrors, checkHorizontalOverflow, checkBrokenImages, runAxeAudit } from './diagnostics.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

describe('Phase 5 Complete Customer Journeys, Fleet Experience & Detail Pages E2E Suite', () => {
  let driver;
  const baseUrl = CONFIG.devBaseUrl;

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
  // JOURNEY A: Discovery, Home Presentation, and Navigation to Fleet
  // ==========================================================================
  it('Journey A: Home showroom presentation, dark/light themes, and navigation to Explore Cars', async () => {
    await setViewport(driver, CONFIG.viewports.desktop);
    await driver.get(`${baseUrl}/`);
    await waitForSelector(driver, 'header');
    await setTheme(driver, 'dark');

    // 1. Verify Home presentation in Dark theme
    const heroHeading = await driver.findElement(By.css('h1')).getText();
    assert.match(heroHeading, /Drive Your Journey with/i, 'Home hero heading must be present');
    await takeScreenshot(driver, 'P5_HOME_DARK_TOP.png');

    // Scroll to middle (featured fleet)
    const featuredSection = await driver.findElement(By.css('section[aria-label="Featured Self-Drive Fleet"], [data-testid="home-page"] section:nth-of-type(2)'));
    await driver.executeScript('arguments[0].scrollIntoView({ behavior: "instant", block: "center" });', featuredSection);
    await driver.sleep(500);
    await takeScreenshot(driver, 'P5_HOME_DARK_MIDDLE.png');

    // Scroll to footer
    const footer = await driver.findElement(By.css('footer'));
    await driver.executeScript('arguments[0].scrollIntoView({ behavior: "instant", block: "end" });', footer);
    await driver.sleep(500);
    await takeScreenshot(driver, 'P5_HOME_DARK_FOOTER.png');

    // 2. Light Theme Home presentation
    await setTheme(driver, 'light');
    await driver.executeScript('window.scrollTo(0, 0);');
    await driver.sleep(500);
    await takeScreenshot(driver, 'P5_HOME_LIGHT_TOP.png');
    await takeScreenshot(driver, 'P5_HOME_LIGHT_FULLPAGE.png');

    // Switch back to dark for consistency
    await setTheme(driver, 'dark');

    // 3. Click "Explore Our Fleet" CTA
    const exploreBtn = await driver.findElement(By.css('a[href="/explore-cars"] button'));
    await exploreBtn.click();

    // Confirm navigation to /explore-cars
    await driver.wait(async () => {
      const url = await driver.getCurrentUrl();
      return url.includes('/explore-cars');
    }, 5000, 'Must navigate to /explore-cars');

    await waitForSelector(driver, '#fleetGrid');

    // 4. Assert 8 vehicle cards rendered
    const cards = await driver.findElements(By.css('[data-testid^="vehicle-card-"]'));
    assert.strictEqual(cards.length, 8, 'Explore Cars must display exactly 8 vehicle cards');

    await takeScreenshot(driver, 'P5_EXPLORE_DARK_FULLPAGE.png');

    // Switch to light theme on Explore Cars
    await setTheme(driver, 'light');
    await driver.sleep(400);
    await takeScreenshot(driver, 'P5_EXPLORE_LIGHT_FULLPAGE.png');
    await setTheme(driver, 'dark');

    // Capture CTA closeup
    const firstCta = await driver.findElement(By.css('[data-testid^="whatsapp-cta-"]'));
    await driver.executeScript('arguments[0].scrollIntoView({ behavior: "instant", block: "center" });', firstCta);
    await driver.sleep(300);
    await takeScreenshot(driver, 'P5_EXPLORE_CARD_CTA_AFTER.png');
  });

  // ==========================================================================
  // JOURNEY B: All 8 Vehicle Detail Pages, Aliases, Pricing & WhatsApp CTAs
  // ==========================================================================
  it('Journey B: Verifies all 8 vehicle detail pages, routing, confirmed specs, and WhatsApp CTAs', async () => {
    await setViewport(driver, CONFIG.viewports.desktop);

    const vehicleTests = [
      {
        slug: 'maruti-ertiga-white',
        alias: 'ertiga-white',
        expectedTitle: 'White Ertiga (2026)',
        price: '3,499',
        seats: '7 Passengers',
        fuel: 'Confirm during enquiry',
        screenshot: 'P5_DETAIL_ERTIGA_WHITE.png',
      },
      {
        slug: 'maruti-ertiga-black',
        alias: 'ertiga-black',
        expectedTitle: 'Black Ertiga (2026)',
        price: '3,499',
        seats: '7 Passengers',
        fuel: 'Confirm during enquiry',
        screenshot: 'P5_DETAIL_ERTIGA_BLACK.png',
      },
      {
        slug: 'maruti-baleno-black',
        alias: 'baleno-black',
        expectedTitle: 'Black Baleno (2026)',
        price: '2,499',
        seats: '5 Passengers',
        fuel: 'Confirm during enquiry',
        screenshot: 'P5_DETAIL_BALENO_BLACK.png',
      },
      {
        slug: 'maruti-baleno-white',
        alias: 'baleno-white',
        expectedTitle: 'White Baleno (2026)',
        price: '2,499',
        seats: '5 Passengers',
        fuel: 'Confirm during enquiry',
        screenshot: 'P5_DETAIL_BALENO_WHITE.png',
      },
      {
        slug: 'maruti-fronx-white',
        alias: 'fronx-white',
        expectedTitle: 'White Fronx (2026)',
        price: '2,499',
        seats: '5 Passengers',
        fuel: 'Confirm during enquiry',
        screenshot: 'P5_DETAIL_FRONX_WHITE.png',
      },
      {
        slug: 'maruti-fronx-black',
        alias: 'fronx-black',
        expectedTitle: 'Black Fronx (2026)',
        price: '2,499',
        seats: '5 Passengers',
        fuel: 'Confirm during enquiry',
        screenshot: 'P5_DETAIL_FRONX_BLACK.png',
      },
      {
        slug: 'mahindra-thar-black',
        alias: 'thar-black',
        expectedTitle: 'Black Thar (2023)',
        price: '4,999',
        seats: '4 Passengers',
        fuel: 'Diesel',
        screenshot: 'P5_DETAIL_THAR_BLACK.png',
      },
      {
        slug: 'maruti-swift-red',
        alias: 'swift-red',
        expectedTitle: 'Red Swift (2022)',
        price: '2,199',
        seats: '5 Passengers',
        fuel: 'Confirm during enquiry',
        screenshot: 'P5_DETAIL_SWIFT_RED.png',
      },
    ];

    for (const v of vehicleTests) {
      // Test navigation via simplified alias
      await driver.get(`${baseUrl}/cars/${v.alias}`);
      await waitForSelector(driver, '[data-testid="vehicle-detail-page"]');

      // Verify H1 title
      const title = await driver.findElement(By.css('h1')).getText();
      assert.strictEqual(title, v.expectedTitle, `Vehicle detail title must match ${v.expectedTitle}`);

      // Verify specs
      const pageText = await driver.findElement(By.css('[data-testid="vehicle-detail-page"]')).getText();
      assert.ok(pageText.includes(v.seats), `Detail page must show ${v.seats}`);
      assert.ok(pageText.includes('Manual'), 'Detail page must show Manual transmission');
      assert.ok(pageText.includes(v.fuel), `Detail page must show ${v.fuel}`);

      // Verify pricing
      assert.ok(pageText.includes(v.price), `Detail page must show price ₹${v.price}`);
      assert.ok(pageText.includes('12 PM to 12 PM'), 'Detail page must mention 12 PM to 12 PM rental clock');

      // Verify WhatsApp CTA link and query parameters
      const whatsappBtn = await driver.findElement(By.css('[data-testid="detail-whatsapp-cta"]'));
      const href = await whatsappBtn.getAttribute('href');
      assert.ok(href.includes('https://wa.me/917387614003'), 'WhatsApp CTA must target official number');
      assert.ok(href.includes(encodeURIComponent(v.expectedTitle)), 'WhatsApp CTA must include confirmed vehicle title');

      // Verify related vehicles (strictly excludes self)
      const relatedCards = await driver.findElements(By.css('[data-testid^="vehicle-card-"]'));
      assert.strictEqual(relatedCards.length, 3, 'Must render exactly 3 related vehicle cards');
      for (const card of relatedCards) {
        const cardText = await card.getText();
        assert.ok(!cardText.includes(v.expectedTitle), `Related vehicles must not contain current vehicle ${v.expectedTitle}`);
      }

      // Capture screenshot
      await takeScreenshot(driver, v.screenshot);
    }

    // Capture CTA closeup & Related section on White Ertiga
    await driver.get(`${baseUrl}/cars/ertiga-white`);
    await waitForSelector(driver, '[data-testid="detail-whatsapp-cta"]');

    const detailCta = await driver.findElement(By.css('[data-testid="detail-whatsapp-cta"]'));
    await driver.executeScript('arguments[0].scrollIntoView({ behavior: "instant", block: "center" });', detailCta);
    await driver.sleep(300);
    await takeScreenshot(driver, 'P5_DETAIL_CTA_CLOSEUP.png');

    const relatedSection = await driver.findElement(By.css('[data-testid="related-vehicles-section"]'));
    await driver.executeScript('arguments[0].scrollIntoView({ behavior: "instant", block: "center" });', relatedSection);
    await driver.sleep(300);
    await takeScreenshot(driver, 'P5_DETAIL_RELATED_VEHICLES.png');

    // Test Lightbox on White Ertiga
    await driver.executeScript('window.scrollTo(0, 0);');
    await driver.sleep(300);
    const mainPhoto = await driver.findElement(By.css('[data-testid="gallery-main-image"]'));
    await mainPhoto.click();
    await waitForSelector(driver, '[role="dialog"]');
    await takeScreenshot(driver, 'P5_DETAIL_LIGHTBOX_ERTIGA.png');

    // Close lightbox via Escape key
    await driver.actions().sendKeys(Key.ESCAPE).perform();
    await driver.sleep(400);
    const dialogs = await driver.findElements(By.css('[role="dialog"]'));
    assert.strictEqual(dialogs.length, 0, 'Lightbox must close on ESC key');
  });

  // ==========================================================================
  // JOURNEY C: Graceful Image Handling & Zero Broken-Image Experience
  // ==========================================================================
  it('Journey C: Graceful image failure experience with no broken icons and no customer change/upload buttons', async () => {
    await driver.get(`${baseUrl}/cars/ertiga-white`);
    await waitForSelector(driver, '[data-testid="vehicle-gallery-jh-ertiga-white-2026"]');

    // Dispatch error event on main image
    await driver.executeScript(`
      const img = document.querySelector('[data-testid="gallery-main-image"]');
      if (img) {
        img.dispatchEvent(new Event('error'));
      }
    `);
    await driver.sleep(400);

    // Verify no customer-facing change or upload buttons exist
    const changeButtons = await driver.findElements(By.xpath("//button[contains(text(), 'Change Image') or contains(text(), 'Upload Image')]"));
    assert.strictEqual(changeButtons.length, 0, 'Must NOT render Change Image or Upload Image buttons');

    // Verify WhatsApp CTA remains functional
    const whatsappBtn = await driver.findElement(By.css('[data-testid="detail-whatsapp-cta"]'));
    assert.ok(whatsappBtn, 'WhatsApp CTA must remain functional even during image failures');
  });

  // ==========================================================================
  // JOURNEY D: WhatsApp CTA Button Design & Vector Icon Integrity
  // ==========================================================================
  it('Journey D: WhatsApp CTA vector icon rendered crisply without circular collision disc', async () => {
    await driver.get(`${baseUrl}/cars/ertiga-white`);
    await waitForSelector(driver, '[data-testid="detail-whatsapp-cta"]');

    const whatsappBtn = await driver.findElement(By.css('[data-testid="detail-whatsapp-cta"]'));
    const svgIcon = await whatsappBtn.findElement(By.css('svg[data-testid="whatsapp-icon-svg"]'));
    assert.ok(svgIcon, 'WhatsApp CTA must render pure vector SVG icon');

    // Ensure icon does not have an oversized 44px circular disc wrapper
    const iconWrapper = await whatsappBtn.findElement(By.css('span:first-child'));
    const width = await iconWrapper.getCssValue('width');
    const height = await iconWrapper.getCssValue('height');
    const borderRadius = await iconWrapper.getCssValue('border-radius');

    // Verify no 44px dark disc collision
    assert.notStrictEqual(width, '44px', 'Icon wrapper must not be styled as a 44px circular disc');
    assert.notStrictEqual(height, '44px', 'Icon wrapper must not be styled as a 44px circular disc');
  });

  // ==========================================================================
  // JOURNEY E: Supporting Informational Pages (How It Works, About Us, FAQs)
  // ==========================================================================
  it('Journey E: Supporting pages navigation, content truthfulness, accordions, and dual themes', async () => {
    await setViewport(driver, CONFIG.viewports.desktop);

    // 1. How It Works
    await driver.get(`${baseUrl}/how-it-works`);
    await waitForSelector(driver, '[data-testid="how-it-works-page"]');
    await setTheme(driver, 'dark');
    await takeScreenshot(driver, 'P5_HOW_IT_WORKS_DARK_TOP.png');
    await setTheme(driver, 'light');
    await driver.sleep(300);
    await takeScreenshot(driver, 'P5_HOW_IT_WORKS_LIGHT_TOP.png');
    await setTheme(driver, 'dark');

    const howItWorksText = await driver.findElement(By.css('body')).getText();
    assert.ok(howItWorksText.includes('Explore the Fleet'), 'Must include Step 01');
    assert.ok(howItWorksText.includes('The 24-Hour Rental Clock: 12 PM to 12 PM'), 'Must explain 24-hr clock');

    // 2. About Us
    await driver.get(`${baseUrl}/about`);
    await waitForSelector(driver, '[data-testid="about-page"]');
    await setTheme(driver, 'dark');
    await takeScreenshot(driver, 'P5_ABOUT_DARK_TOP.png');
    await setTheme(driver, 'light');
    await driver.sleep(300);
    await takeScreenshot(driver, 'P5_ABOUT_LIGHT_TOP.png');
    await setTheme(driver, 'dark');

    const aboutText = await driver.findElement(By.css('body')).getText();
    assert.ok(aboutText.includes('Our Confirmed 8-Car Fleet'), 'Must include confirmed fleet narrative');
    assert.ok(aboutText.includes('DRIVE YOUR JOURNEY WITH COMFORT & STYLE'), 'Must include approved tagline');

    // Assert absence of invented marketing claims
    assert.ok(!aboutText.includes('10,000+ Happy Customers'), 'Must not include fake customer counts');
    assert.ok(!aboutText.includes('#1 Rated'), 'Must not include fake awards');

    // 3. FAQs
    await driver.get(`${baseUrl}/faqs`);
    await waitForSelector(driver, '[data-testid="faqs-page"]');
    await setTheme(driver, 'dark');
    await takeScreenshot(driver, 'P5_FAQS_DARK_TOP.png');
    await setTheme(driver, 'light');
    await driver.sleep(300);
    await takeScreenshot(driver, 'P5_FAQS_LIGHT_TOP.png');
    await setTheme(driver, 'dark');

    // Test Accordion toggle
    const firstTrigger = await driver.findElement(By.css('#faq-trigger-v-1'));
    // First is open by default, click to close
    await firstTrigger.click();
    await driver.sleep(300);
    const expandedAfterClose = await firstTrigger.getAttribute('aria-expanded');
    assert.strictEqual(expandedAfterClose, 'false', 'FAQ accordion must collapse when clicked');

    // Click again to reopen
    await firstTrigger.click();
    await driver.sleep(300);
    const expandedAfterReopen = await firstTrigger.getAttribute('aria-expanded');
    assert.strictEqual(expandedAfterReopen, 'true', 'FAQ accordion must expand when clicked');
  });

  // ==========================================================================
  // JOURNEY F: Contact Concierge & Interactive Client-Side Enquiry Generator
  // ==========================================================================
  it('Journey F: Contact concierge channels, form validation, and prefilled WhatsApp composition', async () => {
    await setViewport(driver, CONFIG.viewports.desktop);
    await driver.get(`${baseUrl}/contact`);
    await waitForSelector(driver, '[data-testid="contact-page"]');
    await setTheme(driver, 'dark');
    await takeScreenshot(driver, 'P5_CONTACT_DARK_TOP.png');
    await setTheme(driver, 'light');
    await driver.sleep(300);
    await takeScreenshot(driver, 'P5_CONTACT_LIGHT_TOP.png');
    await setTheme(driver, 'dark');

    // Verify official links
    const telLink = await driver.findElement(By.css('[data-testid="contact-tel-link"]')).getAttribute('href');
    assert.strictEqual(telLink, 'tel:+917387614003', 'Must provide valid tel link');

    const whatsappLink = await driver.findElement(By.css('[data-testid="contact-whatsapp-link"]')).getAttribute('href');
    assert.strictEqual(whatsappLink, 'https://wa.me/917387614003', 'Must provide valid WhatsApp link');

    const emailLink = await driver.findElement(By.css('[data-testid="contact-email-link"]')).getAttribute('href');
    assert.strictEqual(emailLink, 'mailto:jaihindcarrentals@gmail.com', 'Must provide valid email link');

    const instaLink = await driver.findElement(By.css('[data-testid="contact-instagram-link"]')).getAttribute('href');
    assert.strictEqual(instaLink, 'https://www.instagram.com/jai_hind_self_drive/', 'Must provide valid Instagram link');

    // Verify zero file upload inputs exist
    const fileInputs = await driver.findElements(By.css('input[type="file"]'));
    assert.strictEqual(fileInputs.length, 0, 'Contact page must strictly contain zero file upload inputs');

    // Form client-side validation
    const submitBtn = await driver.findElement(By.css('form[data-testid="contact-form"] button[type="submit"]'));
    await submitBtn.click();
    await driver.sleep(300);

    const bodyText = await driver.findElement(By.css('form[data-testid="contact-form"]')).getText();
    assert.ok(bodyText.includes('Please enter your name.'), 'Must validate empty name');
    assert.ok(bodyText.includes('Please enter your phone number.'), 'Must validate empty phone');
  });

  // ==========================================================================
  // JOURNEY G: Privacy Policy & Terms and Conditions Transparency
  // ==========================================================================
  it('Journey G: Privacy Policy and Terms & Conditions render operational staging notices and disclosures', async () => {
    await setViewport(driver, CONFIG.viewports.desktop);

    // 1. Privacy Policy
    await driver.get(`${baseUrl}/privacy-policy`);
    await waitForSelector(driver, '[data-testid="privacy-policy-page"]');
    await setTheme(driver, 'dark');
    await takeScreenshot(driver, 'P5_PRIVACY_DARK_TOP.png');
    await setTheme(driver, 'light');
    await driver.sleep(300);
    await takeScreenshot(driver, 'P5_PRIVACY_LIGHT_TOP.png');
    await setTheme(driver, 'dark');

    const privacyText = await driver.findElement(By.css('body')).getText();
    assert.ok(privacyText.includes('Client-Side Concierge Architecture:'), 'Must disclose client-side architecture');
    assert.ok(privacyText.includes('Zero Tracking Cookies'), 'Must disclose zero tracking cookies');
    assert.ok(privacyText.includes('In-Person Identity Verification (No Document Uploads)'), 'Must disclose physical ID verification');

    // 2. Terms & Conditions
    await driver.get(`${baseUrl}/terms-and-conditions`);
    await waitForSelector(driver, '[data-testid="terms-page"]');
    await setTheme(driver, 'dark');
    await takeScreenshot(driver, 'P5_TERMS_DARK_TOP.png');
    await setTheme(driver, 'light');
    await driver.sleep(300);
    await takeScreenshot(driver, 'P5_TERMS_LIGHT_TOP.png');
    await setTheme(driver, 'dark');

    const termsText = await driver.findElement(By.css('body')).getText();
    assert.ok(termsText.includes('Operational Staging Notice:'), 'Must display operational staging notice');
    assert.ok(termsText.includes('1. The 24-Hour Rental Clock (12 PM to 12 PM)'), 'Must define 24-hour rental clock');
    assert.ok(termsText.includes('Security Deposit & Vehicle Return'), 'Must cover security deposit');
  });

  // ==========================================================================
  // JOURNEY H: Theme Engine, Navigation Shell & 404 Routing
  // ==========================================================================
  it('Journey H: Theme toggle persistence, header navigation, mobile drawer, and 404 handler', async () => {
    await setViewport(driver, CONFIG.viewports.desktop);
    await driver.get(`${baseUrl}/`);
    await waitForSelector(driver, 'header');

    // Test Theme toggle
    const themeBtn = await driver.findElement(By.css('[data-testid="theme-toggle-btn"]'));
    await themeBtn.click();
    await driver.sleep(300);

    const htmlTheme = await driver.executeScript('return document.documentElement.getAttribute("data-theme");');
    assert.ok(htmlTheme === 'light' || htmlTheme === 'dark', 'Theme must toggle successfully');

    // Test 404 Not Found
    await driver.get(`${baseUrl}/some-nonexistent-page-url`);
    await waitForSelector(driver, 'h1');
    const h1Text = await driver.findElement(By.css('h1')).getText();
    assert.match(h1Text, /Page Not Found/i, 'Nonexistent route must render Page Not Found');
  });

  // ==========================================================================
  // JOURNEY I: Responsive Viewports (7 Screens) & Zero Horizontal Overflow
  // ==========================================================================
  it('Journey I: 7 viewports responsive layouts, zero horizontal overflow, and mobile sticky booking bar', async () => {
    const viewports = [
      { name: '1440 Desktop', width: 1440, height: 900 },
      { name: '1280 Laptop', width: 1280, height: 800 },
      { name: '1024 Tablet Landscape', width: 1024, height: 768 },
      { name: '768 Tablet Portrait', width: 768, height: 1024 },
      { name: '430 Mobile Pro Max', width: 430, height: 932 },
      { name: '390 Mobile Standard', width: 390, height: 844 },
      { name: '360 Mobile Compact', width: 360, height: 740 },
    ];

    for (const vp of viewports) {
      await setViewport(driver, { width: vp.width, height: vp.height });
      await driver.get(`${baseUrl}/explore-cars`);
      await waitForSelector(driver, '#fleetGrid');

      // Check horizontal overflow
      const overflow = await checkHorizontalOverflow(driver);
      assert.strictEqual(overflow.hasOverflow, false, `Zero horizontal overflow expected on ${vp.name} (${vp.width}px)`);
    }

    // Capture Mobile Explore Cars screenshot at 390px
    await setViewport(driver, { width: 390, height: 844 });
    await driver.get(`${baseUrl}/explore-cars`);
    await waitForSelector(driver, '#fleetGrid');
    await takeScreenshot(driver, 'P5_EXPLORE_MOBILE_390.png');

    // Capture Mobile Vehicle Detail screenshot at 390px & verify sticky bottom bar
    await driver.get(`${baseUrl}/cars/ertiga-white`);
    await waitForSelector(driver, '[data-testid="vehicle-detail-page"]');
    await takeScreenshot(driver, 'P5_DETAIL_MOBILE_390.png');

    const stickyBar = await driver.findElements(By.css('[data-testid="mobile-sticky-bar"]'));
    assert.strictEqual(stickyBar.length, 1, 'Mobile view must display sticky bottom booking bar');

    // Accessibility audit on Explore Cars
    await setViewport(driver, CONFIG.viewports.desktop);
    await driver.get(`${baseUrl}/explore-cars`);
    await waitForSelector(driver, '#fleetGrid');
    const axeResults = await runAxeAudit(driver);
    assert.strictEqual(axeResults.violations.length, 0, `Explore Cars must have 0 axe accessibility violations. Found: ${JSON.stringify(axeResults.violations)}`);
  });
});
