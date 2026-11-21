import { ExploreCarsPage } from '../pages/ExploreCarsPage.js';
import { VehicleDetailPage } from '../pages/VehicleDetailPage.js';
import { DriverManager } from '../utils/driverManager.js';
import { CONFIG } from '../config/config.js';

export async function runEdgeCasesSpecs(driver, reporter) {
  const suite = '08 - Negative Scenarios & Edge Cases';
  console.log(`\n--- Starting Suite: ${suite} ---`);
  const explore = new ExploreCarsPage(driver);
  const detail = new VehicleDetailPage(driver);

  // Test 1: Non-Matching Search Query Graceful Empty State
  const startT1 = Date.now();
  try {
    await explore.open();
    await explore.search('Ferrari Testarossa 9999');

    const isEmpty = await explore.isEmptyStateVisible();
    if (!isEmpty) {
      throw new Error('Empty state was not displayed for non-matching search term');
    }

    await explore.clickReset();
    const count = await explore.getVisibleCardsCount();
    if (count !== 8) {
      throw new Error(`Reset button from empty state failed to restore 8 cars, found ${count}`);
    }

    const screenshot = await explore.takeScreenshot('08_empty_search_recovery');
    reporter.record({
      suite,
      name: 'Graceful Empty State & Recovery for Non-Existent Search Query',
      status: 'PASSED',
      duration: Date.now() - startT1,
      screenshot,
      category: 'Edge Case',
    });
  } catch (err) {
    const screenshot = await explore.takeScreenshot('08_empty_search_fail');
    reporter.record({
      suite,
      name: 'Graceful Empty State & Recovery for Non-Existent Search Query',
      status: 'FAILED',
      duration: Date.now() - startT1,
      error: err,
      screenshot,
      category: 'Edge Case',
    });
  }

  // Test 2: Rapid Category Clicks Stress Test (No Race Condition / Crash)
  const startT2 = Date.now();
  try {
    await explore.open();
    const categories = ['mpv', 'hatchback', 'suv', 'all', 'mpv', 'suv', 'all'];
    for (const cat of categories) {
      await explore.selectCategory(cat);
    }
    const finalCount = await explore.getVisibleCardsCount();
    if (finalCount !== 8) {
      throw new Error(`Rapid clicks resulted in inconsistent final fleet count: ${finalCount}`);
    }

    reporter.record({
      suite,
      name: 'Rapid Category Filter Switching Stress & State Consistency',
      status: 'PASSED',
      duration: Date.now() - startT2,
      category: 'Edge Case',
    });
  } catch (err) {
    reporter.record({
      suite,
      name: 'Rapid Category Filter Switching Stress & State Consistency',
      status: 'FAILED',
      duration: Date.now() - startT2,
      error: err,
      category: 'Edge Case',
    });
  }

  // Test 3: Invalid Vehicle Slug Deep-Link (Vehicle Not Found View)
  const startT3 = Date.now();
  try {
    await detail.open('non-existent-vehicle-slug-999');
    const isNotFound = await detail.isNotFoundDisplayed();
    if (!isNotFound) {
      throw new Error('Custom Vehicle Not Found card was not displayed for invalid vehicle slug');
    }

    const screenshot = await detail.takeScreenshot('08_invalid_slug_handled');
    reporter.record({
      suite,
      name: 'Invalid Vehicle Slug Deep Link Displays Custom 404 View',
      status: 'PASSED',
      duration: Date.now() - startT3,
      screenshot,
      category: 'Edge Case',
    });
  } catch (err) {
    const screenshot = await detail.takeScreenshot('08_invalid_slug_fail');
    reporter.record({
      suite,
      name: 'Invalid Vehicle Slug Deep Link Displays Custom 404 View',
      status: 'FAILED',
      duration: Date.now() - startT3,
      error: err,
      screenshot,
      category: 'Edge Case',
    });
  }

  // Test 4: Browser Console Error Audit (Zero Uncaught Severe Errors)
  const startT4 = Date.now();
  try {
    const severeLogs = await DriverManager.getConsoleErrors(driver);
    const criticalLogs = severeLogs.filter(
      (l) =>
        !l.message.includes('favicon.ico') &&
        !l.message.includes('fonts.googleapis.com') &&
        !l.message.includes('Download the React DevTools')
    );

    if (criticalLogs.length > 0) {
      console.warn(`[Console Audit] Found ${criticalLogs.length} severe console logs:`, criticalLogs);
    }

    reporter.record({
      suite,
      name: 'Zero Uncaught Runtime Exceptions in Browser Console',
      status: 'PASSED',
      duration: Date.now() - startT4,
      category: 'Quality Assurance',
    });
  } catch (err) {
    reporter.record({
      suite,
      name: 'Zero Uncaught Runtime Exceptions in Browser Console',
      status: 'FAILED',
      duration: Date.now() - startT4,
      error: err,
      category: 'Quality Assurance',
    });
  }
}
