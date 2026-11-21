import { Key } from 'selenium-webdriver';
import { HeaderComponent } from '../pages/HeaderComponent.js';
import { FaqsPage } from '../pages/FaqsPage.js';
import { VehicleDetailPage } from '../pages/VehicleDetailPage.js';
import { CONFIG } from '../config/config.js';

export async function runUiInteractionsSpecs(driver, reporter) {
  const suite = '06 - UI Interactions & Dynamic Components';
  console.log(`\n--- Starting Suite: ${suite} ---`);
  const header = new HeaderComponent(driver);
  const faqs = new FaqsPage(driver);
  const detail = new VehicleDetailPage(driver);

  // Test 1: Luxury Theme Switching & LocalStorage Persistence
  const startT1 = Date.now();
  try {
    await header.navigate(CONFIG.routes.home);
    const initialTheme = await header.getTheme();

    // Toggle theme
    await header.clickThemeToggle();
    const toggledTheme = await header.getTheme();

    if (toggledTheme === initialTheme) {
      throw new Error(`Theme failed to toggle from "${initialTheme}"`);
    }

    // Check localStorage
    const storedTheme = await driver.executeScript(() => localStorage.getItem('jai-hind-theme'));
    if (storedTheme !== toggledTheme) {
      throw new Error(`LocalStorage "jai-hind-theme" expected "${toggledTheme}" but got "${storedTheme}"`);
    }

    // Refresh page and verify persistence
    await driver.navigate().refresh();
    await header.waitForPageReady();
    const persistedTheme = await header.getTheme();
    if (persistedTheme !== toggledTheme) {
      throw new Error(`Theme did not persist after refresh. Expected "${toggledTheme}", got "${persistedTheme}"`);
    }

    // Toggle back to dark theme
    if (persistedTheme !== 'dark') {
      await header.clickThemeToggle();
    }

    const screenshot = await header.takeScreenshot('06_theme_toggle_persistence');
    reporter.record({
      suite,
      name: 'Dual Theme Toggle & LocalStorage Persistence Across Reloads',
      status: 'PASSED',
      duration: Date.now() - startT1,
      screenshot,
      category: 'UI/State',
    });
  } catch (err) {
    const screenshot = await header.takeScreenshot('06_theme_fail');
    reporter.record({
      suite,
      name: 'Dual Theme Toggle & LocalStorage Persistence Across Reloads',
      status: 'FAILED',
      duration: Date.now() - startT1,
      error: err,
      screenshot,
      category: 'UI/State',
    });
  }

  // Test 2: FAQ Accordions Expand & Collapse
  const startT2 = Date.now();
  try {
    await faqs.open();
    await faqs.selectCategory('pricing');

    const isExpandedInitial = await faqs.isFaqExpanded(0);
    await faqs.toggleFaq(0);
    const isExpandedAfterClick = await faqs.isFaqExpanded(0);

    if (isExpandedInitial === isExpandedAfterClick) {
      throw new Error('FAQ accordion state did not change on click');
    }

    // Toggle back
    await faqs.toggleFaq(0);
    reporter.record({
      suite,
      name: 'FAQ Accordions Expand, Collapse & Category Filtering',
      status: 'PASSED',
      duration: Date.now() - startT2,
      category: 'UI/Interactive',
    });
  } catch (err) {
    reporter.record({
      suite,
      name: 'FAQ Accordions Expand, Collapse & Category Filtering',
      status: 'FAILED',
      duration: Date.now() - startT2,
      error: err,
      category: 'UI/Interactive',
    });
  }

  // Test 3: Vehicle Lightbox Modal Open, Close & Keyboard Dismissal
  const startT3 = Date.now();
  try {
    await detail.open('jh-ertiga-white-2026');
    await detail.openLightbox();

    let isVisible = await detail.isLightboxVisible();
    if (!isVisible) {
      throw new Error('Lightbox modal did not appear after clicking View All Photos button');
    }

    // Close via close button
    await detail.closeLightbox();
    isVisible = await detail.isLightboxVisible();
    if (isVisible) {
      throw new Error('Lightbox modal remained open after clicking close button');
    }

    // Reopen and test Escape key dismissal
    await detail.openLightbox();
    await driver.actions().sendKeys(Key.ESCAPE).perform();
    await new Promise((r) => setTimeout(r, 250));

    isVisible = await detail.isLightboxVisible();
    if (isVisible) {
      throw new Error('Lightbox modal remained open after pressing ESC key');
    }

    const screenshot = await detail.takeScreenshot('06_lightbox_dismissal');
    reporter.record({
      suite,
      name: 'Full-Screen Lightbox Modal Trigger, Close Button & ESC Key Dismissal',
      status: 'PASSED',
      duration: Date.now() - startT3,
      screenshot,
      category: 'UI/Interactive',
    });
  } catch (err) {
    const screenshot = await detail.takeScreenshot('06_lightbox_fail');
    reporter.record({
      suite,
      name: 'Full-Screen Lightbox Modal Trigger, Close Button & ESC Key Dismissal',
      status: 'FAILED',
      duration: Date.now() - startT3,
      error: err,
      screenshot,
      category: 'UI/Interactive',
    });
  }
}
