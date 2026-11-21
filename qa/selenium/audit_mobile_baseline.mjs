import fs from 'fs';
import { createDriver } from './browser.mjs';
import { CONFIG } from './config.mjs';
import { takeScreenshot, setViewport } from './helpers.mjs';
import { checkHorizontalOverflow } from './diagnostics.mjs';

const VIEWPORTS = [
  { name: 'desktop_1440', width: 1440, height: 900 },
  { name: 'desktop_1280', width: 1280, height: 800 },
  { name: 'tablet_1024', width: 1024, height: 768 },
  { name: 'tablet_768', width: 768, height: 1024 },
  { name: 'mobile_430', width: 430, height: 932 },
  { name: 'mobile_390', width: 390, height: 844 },
  { name: 'mobile_360', width: 360, height: 800 },
];

const ROUTES = [
  { path: '/', name: 'home' },
  { path: '/explore-cars', name: 'explore' },
  { path: '/cars/ertiga-white-2026', name: 'detail' },
  { path: '/how-it-works', name: 'how_it_works' },
  { path: '/about', name: 'about' },
  { path: '/contact', name: 'contact' },
  { path: '/faqs', name: 'faqs' },
  { path: '/terms', name: 'terms' },
  { path: '/privacy', name: 'privacy' },
];

async function runAudit() {
  console.log('[Audit] Starting Mobile Responsiveness Detailed Audit...');
  const driver = await createDriver('edge', { width: 1440, height: 900 });
  const results = {
    viewportsTested: VIEWPORTS.map(v => v.name),
    overflows: [],
    inspectedButtons: [],
    keyFindings: [],
  };

  try {
    for (const vp of VIEWPORTS) {
      console.log(`\n--- Testing Viewport: ${vp.name} (${vp.width}x${vp.height}) ---`);
      await setViewport(driver, vp);

      for (const route of ROUTES) {
        const url = `${CONFIG.previewBaseUrl}${route.path}`;
        await driver.get(url);
        await driver.sleep(250);

        const overflow = await checkHorizontalOverflow(driver);
        if (overflow.hasOverflow) {
          console.warn(`[OVERFLOW] ${route.name} at ${vp.width}px: scrollWidth=${overflow.scrollWidth}, winWidth=${overflow.innerWidth}`);
          results.overflows.push({
            route: route.path,
            viewport: vp.name,
            width: vp.width,
            scrollWidth: overflow.scrollWidth,
            diff: overflow.scrollWidth - overflow.innerWidth,
            elements: overflow.overflowingElements,
          });
        }

        // Deep button inspection
        const btnData = await driver.executeScript((vpWidth) => {
          const items = [];
          const buttons = Array.from(document.querySelectorAll('button, a.button, a[class*="Button"], a[class*="cta"], a[class*="action"], a[class*="Link"]'));

          buttons.forEach((el) => {
            const rect = el.getBoundingClientRect();
            if (rect.width === 0 && rect.height === 0) return;
            const text = (el.innerText || el.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ');
            if (!text || text.length > 60) return;

            const parent = el.parentElement;
            const parentRect = parent ? parent.getBoundingClientRect() : null;
            const style = window.getComputedStyle(el);
            const parentStyle = parent ? window.getComputedStyle(parent) : null;

            const isPill = style.borderRadius.includes('9999px') || parseFloat(style.borderRadius) >= 24;
            const overflowsParent = parentRect ? (rect.width > parentRect.width + 1) : false;
            const overflowsViewport = (rect.right > vpWidth + 1) || (rect.left < 0);
            
            // Check if height vs border-radius makes the pill look deformed or squished
            // Pill border radius should be half the height or 9999px
            const height = rect.height;
            const width = rect.width;
            const computedRadius = parseFloat(style.borderRadius);
            const isSquished = isPill && (width < height || rect.width > parentRect?.width);

            // Target key buttons of interest
            const isTarget = text.includes('Explore Complete Showroom') ||
                             text.includes('Chat on WhatsApp') ||
                             text.includes('WhatsApp Concierge') ||
                             text.includes('Explore Our Fleet') ||
                             text.includes('Enquire on WhatsApp') ||
                             text.includes('Enquire Now') ||
                             text.includes('Open Enquiry in WhatsApp') ||
                             overflowsParent ||
                             overflowsViewport;

            if (isTarget) {
              items.push({
                text,
                tagName: el.tagName,
                className: el.className ? el.className.toString().slice(0, 60) : '',
                width: Math.round(rect.width),
                height: Math.round(rect.height),
                parentWidth: parentRect ? Math.round(parentRect.width) : null,
                parentDisplay: parentStyle ? parentStyle.display : null,
                overflowsParent,
                overflowsViewport,
                borderRadius: style.borderRadius,
                whiteSpace: style.whiteSpace,
                padding: style.padding,
                fontSize: style.fontSize,
              });
            }
          });

          return items;
        }, vp.width);

        if (btnData.length > 0) {
          results.inspectedButtons.push({
            route: route.path,
            viewport: vp.name,
            viewportWidth: vp.width,
            buttons: btnData,
          });
        }
      }

      // Take screenshots
      if (vp.width === 390) {
        await driver.get(`${CONFIG.previewBaseUrl}/`);
        await driver.sleep(300);
        await takeScreenshot(driver, 'STAGE_A_BEFORE_HOME_MOBILE_390');

        await driver.get(`${CONFIG.previewBaseUrl}/explore-cars`);
        await driver.sleep(300);
        await takeScreenshot(driver, 'STAGE_A_BEFORE_EXPLORE_MOBILE_390');

        await driver.get(`${CONFIG.previewBaseUrl}/cars/ertiga-white-2026`);
        await driver.sleep(300);
        await takeScreenshot(driver, 'STAGE_A_BEFORE_DETAIL_MOBILE_390');
      }

      if (vp.width === 360) {
        await driver.get(`${CONFIG.previewBaseUrl}/`);
        await driver.sleep(300);
        await takeScreenshot(driver, 'STAGE_A_BEFORE_HOME_MOBILE_360');
      }
    }

    fs.writeFileSync('E:/Jai Hind Car Rental/Website/Scratch/audit_results_baseline.json', JSON.stringify(results, null, 2));
    console.log('\n[Audit Complete] Saved to Scratch/audit_results_baseline.json');
    console.log(`Recorded ${results.inspectedButtons.length} button inspection snapshots.`);

  } finally {
    await driver.quit();
  }
}

runAudit().catch(err => {
  console.error('[Audit Error]', err);
  process.exit(1);
});
