import { HeaderComponent } from '../pages/HeaderComponent.js';
import { FooterComponent } from '../pages/FooterComponent.js';
import { CONFIG } from '../config/config.js';

export async function runNavigationSpecs(driver, reporter) {
  const suite = '01 - Navigation & Routing';
  console.log(`\n--- Starting Suite: ${suite} ---`);
  const header = new HeaderComponent(driver);
  const footer = new FooterComponent(driver);

  // Test 1: Load Homepage and verify title
  const startT1 = Date.now();
  try {
    await header.navigate(CONFIG.routes.home);
    const title = await driver.getTitle();
    if (!title.toLowerCase().includes('jai hind car rental')) {
      throw new Error(`Unexpected page title: "${title}"`);
    }
    const screenshot = await header.takeScreenshot('01_home_loaded');
    reporter.record({
      suite,
      name: 'Homepage Title & Initial Load Verification',
      status: 'PASSED',
      duration: Date.now() - startT1,
      screenshot,
      category: 'Navigation',
    });
  } catch (err) {
    const screenshot = await header.takeScreenshot('01_home_fail');
    reporter.record({
      suite,
      name: 'Homepage Title & Initial Load Verification',
      status: 'FAILED',
      duration: Date.now() - startT1,
      error: err,
      screenshot,
      category: 'Navigation',
    });
  }

  // Test 2: Header Navigation to Explore Cars
  const startT2 = Date.now();
  try {
    await header.clickNavLink('Explore Cars');
    await header.waitForPageReady();
    const currentUrl = await driver.getCurrentUrl();
    if (!currentUrl.includes('/explore-cars')) {
      throw new Error(`Expected URL to contain /explore-cars but got: ${currentUrl}`);
    }
    const screenshot = await header.takeScreenshot('01_nav_explore_cars');
    reporter.record({
      suite,
      name: 'Header Link -> Explore Cars',
      status: 'PASSED',
      duration: Date.now() - startT2,
      screenshot,
      category: 'Navigation',
    });
  } catch (err) {
    const screenshot = await header.takeScreenshot('01_nav_explore_fail');
    reporter.record({
      suite,
      name: 'Header Link -> Explore Cars',
      status: 'FAILED',
      duration: Date.now() - startT2,
      error: err,
      screenshot,
      category: 'Navigation',
    });
  }

  // Test 3: Header Navigation to How It Works, About, FAQs, Contact
  const navTargets = [
    { label: 'How It Works', path: '/how-it-works' },
    { label: 'About Us', path: '/about' },
    { label: 'FAQs', path: '/faqs' },
    { label: 'Contact', path: '/contact' },
  ];

  for (const target of navTargets) {
    const startT = Date.now();
    try {
      await header.clickNavLink(target.label);
      await header.waitForPageReady();
      const currentUrl = await driver.getCurrentUrl();
      if (!currentUrl.includes(target.path)) {
        throw new Error(`Expected URL to contain ${target.path} but got: ${currentUrl}`);
      }
      reporter.record({
        suite,
        name: `Header Link -> ${target.label}`,
        status: 'PASSED',
        duration: Date.now() - startT,
        category: 'Navigation',
      });
    } catch (err) {
      reporter.record({
        suite,
        name: `Header Link -> ${target.label}`,
        status: 'FAILED',
        duration: Date.now() - startT,
        error: err,
        category: 'Navigation',
      });
    }
  }

  // Test 4: Header Brand Logo click returns to Home
  const startT4 = Date.now();
  try {
    await header.clickBrand();
    await header.waitForPageReady();
    const currentUrl = await driver.getCurrentUrl();
    if (new URL(currentUrl).pathname !== '/') {
      throw new Error(`Expected URL to be / after brand click but got: ${currentUrl}`);
    }
    reporter.record({
      suite,
      name: 'Brand Wordmark Click Returns to Home',
      status: 'PASSED',
      duration: Date.now() - startT4,
      category: 'Navigation',
    });
  } catch (err) {
    reporter.record({
      suite,
      name: 'Brand Wordmark Click Returns to Home',
      status: 'FAILED',
      duration: Date.now() - startT4,
      error: err,
      category: 'Navigation',
    });
  }

  // Test 5: 404 Not Found Route Handling & Recovery
  const startT5 = Date.now();
  try {
    await header.navigate(CONFIG.routes.notFound);
    const bodyText = await driver.findElement({ css: 'body' }).getText();
    if (!bodyText.toLowerCase().includes('not found') && !bodyText.includes('404')) {
      throw new Error('404 page did not display expected Not Found content');
    }
    const screenshot = await header.takeScreenshot('01_404_not_found');
    reporter.record({
      suite,
      name: 'Non-Existent Route Graceful 404 Handling',
      status: 'PASSED',
      duration: Date.now() - startT5,
      screenshot,
      category: 'Navigation',
    });
  } catch (err) {
    const screenshot = await header.takeScreenshot('01_404_fail');
    reporter.record({
      suite,
      name: 'Non-Existent Route Graceful 404 Handling',
      status: 'FAILED',
      duration: Date.now() - startT5,
      error: err,
      screenshot,
      category: 'Navigation',
    });
  }

  // Test 6: Browser History Back and Forward Navigation
  const startT6 = Date.now();
  try {
    await header.navigate(CONFIG.routes.home);
    await header.navigate(CONFIG.routes.about);
    await driver.navigate().back();
    await header.waitForPageReady();
    const backUrl = await driver.getCurrentUrl();
    if (new URL(backUrl).pathname !== '/') {
      throw new Error(`Browser Back failed. Expected / but got: ${backUrl}`);
    }
    await driver.navigate().forward();
    await header.waitForPageReady();
    const forwardUrl = await driver.getCurrentUrl();
    if (!forwardUrl.includes('/about')) {
      throw new Error(`Browser Forward failed. Expected /about but got: ${forwardUrl}`);
    }
    reporter.record({
      suite,
      name: 'Browser History Navigation (Back / Forward)',
      status: 'PASSED',
      duration: Date.now() - startT6,
      category: 'Navigation',
    });
  } catch (err) {
    reporter.record({
      suite,
      name: 'Browser History Navigation (Back / Forward)',
      status: 'FAILED',
      duration: Date.now() - startT6,
      error: err,
      category: 'Navigation',
    });
  }

  // Test 7: Footer Legal Links (Privacy & Terms)
  const startT7 = Date.now();
  try {
    await footer.clickFooterNavLink('Privacy Policy');
    await footer.waitForPageReady();
    const privacyUrl = await driver.getCurrentUrl();
    if (!privacyUrl.includes('/privacy-policy')) {
      throw new Error(`Expected /privacy-policy but got: ${privacyUrl}`);
    }

    await footer.clickFooterNavLink('Terms & Conditions');
    await footer.waitForPageReady();
    const termsUrl = await driver.getCurrentUrl();
    if (!termsUrl.includes('/terms-and-conditions')) {
      throw new Error(`Expected /terms-and-conditions but got: ${termsUrl}`);
    }

    reporter.record({
      suite,
      name: 'Footer Legal Links (Privacy Policy & Terms)',
      status: 'PASSED',
      duration: Date.now() - startT7,
      category: 'Navigation',
    });
  } catch (err) {
    reporter.record({
      suite,
      name: 'Footer Legal Links (Privacy Policy & Terms)',
      status: 'FAILED',
      duration: Date.now() - startT7,
      error: err,
      category: 'Navigation',
    });
  }
}
