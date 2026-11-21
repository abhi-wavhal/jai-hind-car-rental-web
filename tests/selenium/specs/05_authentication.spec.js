import { BasePage } from '../pages/BasePage.js';
import { CONFIG } from '../config/config.js';

export async function runAuthenticationSpecs(driver, reporter) {
  const suite = '05 - Authentication & Access Verification';
  console.log(`\n--- Starting Suite: ${suite} ---`);
  const page = new BasePage(driver);

  // Test 1: Verify Zero Password Inputs Across Public Site
  const startT1 = Date.now();
  try {
    await page.navigate(CONFIG.routes.home);
    const passwordInputs = await page.countElements('input[type="password"]');
    if (passwordInputs > 0) {
      throw new Error(`Found unexpected password input field on public page!`);
    }

    reporter.record({
      suite,
      name: 'Zero Exposed Password Input Fields on Public Pages',
      status: 'PASSED',
      duration: Date.now() - startT1,
      category: 'Security/Architecture',
    });
  } catch (err) {
    reporter.record({
      suite,
      name: 'Zero Exposed Password Input Fields on Public Pages',
      status: 'FAILED',
      duration: Date.now() - startT1,
      error: err,
      category: 'Security/Architecture',
    });
  }

  // Test 2: Standard Auth Endpoints Gracefully Fallback to 404 (No Auth Surfaces)
  const startT2 = Date.now();
  try {
    const probeRoutes = ['/login', '/admin', '/dashboard', '/register'];
    for (const route of probeRoutes) {
      await page.navigate(route);
      const is404 = await page.isVisible('h1');
      const text = await page.getText('body');
      if (!text.toLowerCase().includes('not found') && !text.includes('404')) {
        throw new Error(`Route ${route} did not display expected 404 page`);
      }
    }

    reporter.record({
      suite,
      name: 'Conventional Auth URLs (/login, /admin, /register) Route to 404 Page',
      status: 'PASSED',
      duration: Date.now() - startT2,
      category: 'Security/Architecture',
    });
  } catch (err) {
    reporter.record({
      suite,
      name: 'Conventional Auth URLs (/login, /admin, /register) Route to 404 Page',
      status: 'FAILED',
      duration: Date.now() - startT2,
      error: err,
      category: 'Security/Architecture',
    });
  }

  // Test 3: Architectural Record: Customer Account Creation & Login
  reporter.record({
    suite,
    name: 'Customer Account Creation & User Authentication',
    status: 'BLOCKED',
    duration: 0,
    error: 'Not Applicable by Architectural Design: Jai Hind Car Rental operates a privacy-first client-side concierge model with direct WhatsApp reservation. No backend database, user accounts, or auth cookies exist.',
    category: 'Architecture Status',
  });
}
