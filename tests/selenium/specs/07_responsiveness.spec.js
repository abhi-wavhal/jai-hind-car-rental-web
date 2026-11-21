import { DriverManager } from '../utils/driverManager.js';
import { BasePage } from '../pages/BasePage.js';
import { HeaderComponent } from '../pages/HeaderComponent.js';
import { CONFIG } from '../config/config.js';

export async function runResponsivenessSpecs(driver, reporter) {
  const suite = '07 - Responsiveness & Viewport Matrix';
  console.log(`\n--- Starting Suite: ${suite} ---`);
  const page = new BasePage(driver);
  const header = new HeaderComponent(driver);

  const viewports = [
    CONFIG.viewports.desktopLarge,
    CONFIG.viewports.desktopStandard,
    CONFIG.viewports.tablet,
    CONFIG.viewports.mobileStandard,
    CONFIG.viewports.mobileCompact,
  ];

  for (const vp of viewports) {
    const startT = Date.now();
    try {
      await DriverManager.setViewport(driver, vp);
      await page.navigate(CONFIG.routes.home);

      // Check horizontal overflow on Homepage
      const homeOverflow = await page.checkHorizontalOverflow();
      if (homeOverflow.hasOverflow) {
        throw new Error(
          `Horizontal overflow detected on Homepage at ${vp.name}: scrollWidth=${homeOverflow.scrollWidth} > clientWidth=${homeOverflow.clientWidth}`
        );
      }

      // Check horizontal overflow on Explore Cars
      await page.navigate(CONFIG.routes.exploreCars);
      const exploreOverflow = await page.checkHorizontalOverflow();
      if (exploreOverflow.hasOverflow) {
        throw new Error(
          `Horizontal overflow detected on Explore Cars at ${vp.name}: scrollWidth=${exploreOverflow.scrollWidth} > clientWidth=${exploreOverflow.clientWidth}`
        );
      }

      // If mobile, test mobile drawer functionality
      if (vp.isMobile) {
        await header.openMobileMenu();
        const isOpen = await header.isMobileMenuOpen();
        if (!isOpen) {
          throw new Error(`Mobile drawer failed to open at ${vp.name}`);
        }
        await header.closeMobileMenu();
      }

      const screenshot = await page.takeScreenshot(`07_viewport_${vp.width}x${vp.height}`);
      reporter.record({
        suite,
        name: `Responsive Fluid Layout & Zero Horizontal Overflow (${vp.name})`,
        status: 'PASSED',
        duration: Date.now() - startT,
        screenshot,
        category: 'Responsiveness',
        viewport: `${vp.width}x${vp.height}`,
      });
    } catch (err) {
      const screenshot = await page.takeScreenshot(`07_fail_${vp.width}x${vp.height}`);
      reporter.record({
        suite,
        name: `Responsive Fluid Layout & Zero Horizontal Overflow (${vp.name})`,
        status: 'FAILED',
        duration: Date.now() - startT,
        error: err,
        screenshot,
        category: 'Responsiveness',
        viewport: `${vp.width}x${vp.height}`,
      });
    }
  }

  // Restore desktop viewport
  await DriverManager.setViewport(driver, CONFIG.viewports.desktopLarge);
}
