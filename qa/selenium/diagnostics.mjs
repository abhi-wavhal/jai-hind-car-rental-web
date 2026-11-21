import fs from 'fs';
import { CONFIG } from './config.mjs';

/**
 * Retrieves console errors from the browser.
 * @param {import('selenium-webdriver').WebDriver} driver 
 * @returns {Promise<Array<{ level: string, message: string }>>}
 */
export async function getConsoleErrors(driver) {
  try {
    const logs = await driver.manage().logs().get('browser');
    return logs
      .filter(entry => entry.level.name === 'SEVERE' || entry.level.name === 'WARNING')
      .map(entry => ({ level: entry.level.name, message: entry.message }))
      .filter(entry =>
        !entry.message.includes('assets.msn.com') &&
        !entry.message.includes('ntp.msn.com') &&
        !entry.message.includes('services.bingapis.com') &&
        !entry.message.includes('bing.com') &&
        !entry.message.includes('edgeChromium') &&
        !entry.message.includes('edgechrntpruby')
      );
  } catch {
    // Some drivers or headless modes may not support logs retrieval directly
    return [];
  }
}

/**
 * Checks if the page has horizontal overflow (scrollWidth > innerWidth).
 * @param {import('selenium-webdriver').WebDriver} driver 
 * @returns {Promise<{ hasOverflow: boolean, scrollWidth: number, innerWidth: number, overflowingElements: string[] }>}
 */
export async function checkHorizontalOverflow(driver) {
  return await driver.executeScript(() => {
    const docWidth = document.documentElement.scrollWidth;
    const winWidth = window.innerWidth;
    const hasOverflow = docWidth > winWidth + 1; // 1px tolerance for subpixel rounding

    const overflowingElements = [];
    if (hasOverflow) {
      const all = document.querySelectorAll('*');
      for (const el of all) {
        const rect = el.getBoundingClientRect();
        if (rect.right > winWidth + 2) {
          overflowingElements.push({
            tag: el.tagName.toLowerCase(),
            id: el.id || '',
            className: typeof el.className === 'string' ? el.className.slice(0, 100) : '',
            right: Math.round(rect.right),
            winWidth: winWidth,
          });
          if (overflowingElements.length >= 5) break; // Limit to first 5
        }
      }
    }

    return {
      hasOverflow,
      scrollWidth: docWidth,
      innerWidth: winWidth,
      overflowingElements,
    };
  });
}

/**
 * Checks for broken images on the current page.
 * @param {import('selenium-webdriver').WebDriver} driver 
 * @returns {Promise<Array<{ src: string, alt: string }>>}
 */
export async function checkBrokenImages(driver) {
  return await driver.executeScript(() => {
    const broken = [];
    const images = document.querySelectorAll('img');
    for (const img of images) {
      if (img.complete && img.naturalWidth === 0) {
        broken.push({
          src: img.getAttribute('src') || '',
          alt: img.getAttribute('alt') || '',
        });
      }
    }
    return broken;
  });
}

/**
 * Runs an axe-core accessibility audit on the active page.
 * @param {import('selenium-webdriver').WebDriver} driver 
 * @returns {Promise<{ violations: any[], passesCount: number, incompleteCount: number }>}
 */
export async function runAxeAudit(driver) {
  let axeSource;
  try {
    axeSource = fs.readFileSync(CONFIG.axeCorePath, 'utf8');
  } catch (err) {
    throw new Error(`Failed to load axe-core script at ${CONFIG.axeCorePath}: ${err.message}`);
  }

  // Inject axe script
  await driver.executeScript(axeSource);

  // Execute axe.run()
  const results = await driver.executeAsyncScript((done) => {
    window.axe.run({ runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'best-practice'] } }, (err, results) => {
      if (err) done({ error: err.message });
      else done(results);
    });
  });

  if (results && results.error) {
    throw new Error(`axe-core execution error: ${results.error}`);
  }

  return {
    violations: results.violations || [],
    passesCount: (results.passes || []).length,
    incompleteCount: (results.incomplete || []).length,
  };
}

