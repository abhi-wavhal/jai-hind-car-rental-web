import { DriverManager } from './utils/driverManager.js';
import { Reporter } from './utils/reporter.js';
import { CONFIG } from './config/config.js';

import { runNavigationSpecs } from './specs/01_navigation.spec.js';
import { runHomepageSpecs } from './specs/02_homepage.spec.js';
import { runCarRentalSpecs } from './specs/03_car_rental.spec.js';
import { runFormsSpecs } from './specs/04_forms.spec.js';
import { runAuthenticationSpecs } from './specs/05_authentication.spec.js';
import { runUiInteractionsSpecs } from './specs/06_ui_interactions.spec.js';
import { runResponsivenessSpecs } from './specs/07_responsiveness.spec.js';
import { runEdgeCasesSpecs } from './specs/08_edge_cases.spec.js';

async function main() {
  console.log(`================================================================`);
  console.log(`  JAI HIND CAR RENTAL — AUTOMATED SELENIUM TEST SUITE RUNNER   `);
  console.log(`  Target Base URL: ${CONFIG.baseUrl}                          `);
  console.log(`================================================================\n`);

  const reporter = new Reporter();
  let driver = null;

  try {
    console.log(`[Runner] Initializing isolated WebDriver instance...`);
    driver = await DriverManager.createDriver(process.env.BROWSER || 'auto', CONFIG.viewports.desktopLarge);
    console.log(`[Runner] WebDriver initialized successfully.\n`);

    // Execute Test Suites
    await runNavigationSpecs(driver, reporter);
    await runHomepageSpecs(driver, reporter);
    await runCarRentalSpecs(driver, reporter);
    await runFormsSpecs(driver, reporter);
    await runAuthenticationSpecs(driver, reporter);
    await runUiInteractionsSpecs(driver, reporter);
    await runResponsivenessSpecs(driver, reporter);
    await runEdgeCasesSpecs(driver, reporter);

  } catch (fatalError) {
    console.error(`[Runner] Fatal execution error:`, fatalError);
  } finally {
    if (driver) {
      console.log(`\n[Runner] Cleaning up and quitting WebDriver...`);
      try {
        await driver.quit();
      } catch (err) {
        console.warn(`[Runner] Driver quit warning:`, err.message);
      }
    }
    // Generate Reports
    reporter.generateReports();
  }

  const summary = reporter.getSummary();
  console.log(`================================================================`);
  console.log(`  TEST RUN COMPLETE: ${summary.total} Total | ${summary.passed} Passed | ${summary.failed} Failed | ${summary.blocked} Blocked`);
  console.log(`  Pass Rate: ${summary.passRate}% | Execution Time: ${summary.totalDurationSec}s`);
  console.log(`================================================================\n`);

  if (summary.failed > 0) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error('Unhandled runner error:', err);
  process.exit(1);
});
