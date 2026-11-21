import { HomePage } from '../pages/HomePage.js';
import { CONFIG } from '../config/config.js';

export async function runHomepageSpecs(driver, reporter) {
  const suite = '02 - Homepage Showroom';
  console.log(`\n--- Starting Suite: ${suite} ---`);
  const home = new HomePage(driver);

  // Test 1: Open Homepage and verify Hero Section content
  const startT1 = Date.now();
  try {
    await home.open();
    const heading = await home.getHeroHeading();
    if (!heading.toLowerCase().includes('comfort & style')) {
      throw new Error(`Hero heading mismatch: "${heading}"`);
    }
    const badge = await home.getHeroBadge();
    if (!badge.includes('PUNE')) {
      throw new Error(`Hero badge mismatch: "${badge}"`);
    }
    const screenshot = await home.takeScreenshot('02_hero_verified');
    reporter.record({
      suite,
      name: 'Hero Section Typography & Badges',
      status: 'PASSED',
      duration: Date.now() - startT1,
      screenshot,
      category: 'UI/Functional',
    });
  } catch (err) {
    const screenshot = await home.takeScreenshot('02_hero_fail');
    reporter.record({
      suite,
      name: 'Hero Section Typography & Badges',
      status: 'FAILED',
      duration: Date.now() - startT1,
      error: err,
      screenshot,
      category: 'UI/Functional',
    });
  }

  // Test 2: Hero Primary CTA navigates to Explore Cars
  const startT2 = Date.now();
  try {
    await home.clickExploreFleet();
    await home.waitForPageReady();
    const url = await driver.getCurrentUrl();
    if (!url.includes('/explore-cars')) {
      throw new Error(`Expected /explore-cars but got: ${url}`);
    }
    reporter.record({
      suite,
      name: 'Hero Primary CTA Button -> Explore Cars Navigation',
      status: 'PASSED',
      duration: Date.now() - startT2,
      category: 'Functional',
    });
  } catch (err) {
    reporter.record({
      suite,
      name: 'Hero Primary CTA Button -> Explore Cars Navigation',
      status: 'FAILED',
      duration: Date.now() - startT2,
      error: err,
      category: 'Functional',
    });
  }

  // Return to home
  await home.open();

  // Test 3: Hero Secondary WhatsApp CTA Link
  const startT3 = Date.now();
  try {
    const whatsAppHref = await home.getAttribute(home.locators.whatsAppHeroBtn, 'href');
    if (!whatsAppHref.includes('wa.me/917387614003')) {
      throw new Error(`WhatsApp hero link invalid: "${whatsAppHref}"`);
    }
    reporter.record({
      suite,
      name: 'Hero Secondary WhatsApp Concierge CTA Link',
      status: 'PASSED',
      duration: Date.now() - startT3,
      category: 'Integration',
    });
  } catch (err) {
    reporter.record({
      suite,
      name: 'Hero Secondary WhatsApp Concierge CTA Link',
      status: 'FAILED',
      duration: Date.now() - startT3,
      error: err,
      category: 'Integration',
    });
  }

  // Test 4: 3 Core Value Proposition Feature Cards
  const startT4 = Date.now();
  try {
    const count = await home.countElements(home.locators.featureCards);
    if (count !== 3) {
      throw new Error(`Expected 3 feature cards but found ${count}`);
    }
    reporter.record({
      suite,
      name: '3 Value Proposition Feature Cards Present',
      status: 'PASSED',
      duration: Date.now() - startT4,
      category: 'UI/Functional',
    });
  } catch (err) {
    reporter.record({
      suite,
      name: '3 Value Proposition Feature Cards Present',
      status: 'FAILED',
      duration: Date.now() - startT4,
      error: err,
      category: 'UI/Functional',
    });
  }

  // Test 5: Featured Fleet Grid renders exactly 4 curated vehicles
  const startT5 = Date.now();
  try {
    const featuredCount = await home.getFeaturedVehiclesCount();
    if (featuredCount !== 4) {
      throw new Error(`Expected exactly 4 featured vehicles on homepage, found ${featuredCount}`);
    }
    const screenshot = await home.takeScreenshot('02_featured_fleet_4');
    reporter.record({
      suite,
      name: 'Curated 4-Vehicle Featured Fleet Showcase',
      status: 'PASSED',
      duration: Date.now() - startT5,
      screenshot,
      category: 'Functional',
    });
  } catch (err) {
    reporter.record({
      suite,
      name: 'Curated 4-Vehicle Featured Fleet Showcase',
      status: 'FAILED',
      duration: Date.now() - startT5,
      error: err,
      category: 'Functional',
    });
  }

  // Test 6: 3-Step Rental Process Journey
  const startT6 = Date.now();
  try {
    const stepsCount = await home.getProcessStepsCount();
    if (stepsCount !== 3) {
      throw new Error(`Expected 3 rental process steps, found ${stepsCount}`);
    }
    reporter.record({
      suite,
      name: '3-Step Self-Drive Rental Journey Flow',
      status: 'PASSED',
      duration: Date.now() - startT6,
      category: 'UI/Functional',
    });
  } catch (err) {
    reporter.record({
      suite,
      name: '3-Step Self-Drive Rental Journey Flow',
      status: 'FAILED',
      duration: Date.now() - startT6,
      error: err,
      category: 'UI/Functional',
    });
  }

  // Test 7: 6 Strategic Pune Service Hubs
  const startT7 = Date.now();
  try {
    const hubsCount = await home.getServiceHubsCount();
    if (hubsCount !== 6) {
      throw new Error(`Expected 6 Pune service hub chips, found ${hubsCount}`);
    }
    reporter.record({
      suite,
      name: '6 Pune Service Delivery Hubs Displayed',
      status: 'PASSED',
      duration: Date.now() - startT7,
      category: 'UI/Functional',
    });
  } catch (err) {
    reporter.record({
      suite,
      name: '6 Pune Service Delivery Hubs Displayed',
      status: 'FAILED',
      duration: Date.now() - startT7,
      error: err,
      category: 'UI/Functional',
    });
  }
}
