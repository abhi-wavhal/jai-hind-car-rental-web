import { ExploreCarsPage } from '../pages/ExploreCarsPage.js';
import { VehicleDetailPage } from '../pages/VehicleDetailPage.js';
import { CONFIG } from '../config/config.js';

export async function runCarRentalSpecs(driver, reporter) {
  const suite = '03 - Car Rental & Fleet Catalogue';
  console.log(`\n--- Starting Suite: ${suite} ---`);
  const explore = new ExploreCarsPage(driver);
  const detail = new VehicleDetailPage(driver);

  // Test 1: Full Fleet Catalogue Load (All 8 Confirmed Vehicles)
  const startT1 = Date.now();
  try {
    await explore.open();
    const countText = await explore.getCountBadgeText();
    if (!countText.includes('8 of 8 Vehicles')) {
      throw new Error(`Count badge expected "8 of 8 Vehicles" but got "${countText}"`);
    }
    const cardCount = await explore.getVisibleCardsCount();
    if (cardCount !== 8) {
      throw new Error(`Expected exactly 8 vehicle cards, found ${cardCount}`);
    }
    const screenshot = await explore.takeScreenshot('03_all_8_cars_loaded');
    reporter.record({
      suite,
      name: 'Full Showroom 8-Vehicle Fleet Catalogue Verification',
      status: 'PASSED',
      duration: Date.now() - startT1,
      screenshot,
      category: 'Functional',
    });
  } catch (err) {
    const screenshot = await explore.takeScreenshot('03_all_8_fail');
    reporter.record({
      suite,
      name: 'Full Showroom 8-Vehicle Fleet Catalogue Verification',
      status: 'FAILED',
      duration: Date.now() - startT1,
      error: err,
      screenshot,
      category: 'Functional',
    });
  }

  // Test 2: Category Filter: 7-Seater MPVs (Ertiga)
  const startT2 = Date.now();
  try {
    await explore.selectCategory('mpv');
    const cards = await explore.getVisibleCardsCount();
    if (cards !== 2) {
      throw new Error(`Expected exactly 2 MPVs, found ${cards}`);
    }
    const titles = await explore.getCardTitles();
    if (!titles.every((t) => t.toLowerCase().includes('ertiga'))) {
      throw new Error(`Expected only Ertiga in MPV category, got: ${titles.join(', ')}`);
    }
    reporter.record({
      suite,
      name: 'Category Filter: 7-Seater MPVs (Exactly 2 Ertigas)',
      status: 'PASSED',
      duration: Date.now() - startT2,
      category: 'Functional',
    });
  } catch (err) {
    reporter.record({
      suite,
      name: 'Category Filter: 7-Seater MPVs (Exactly 2 Ertigas)',
      status: 'FAILED',
      duration: Date.now() - startT2,
      error: err,
      category: 'Functional',
    });
  }

  // Test 3: Category Filter: Hatchbacks (Baleno & Swift)
  const startT3 = Date.now();
  try {
    await explore.selectCategory('hatchback');
    const cards = await explore.getVisibleCardsCount();
    if (cards !== 3) {
      throw new Error(`Expected exactly 3 Hatchbacks, found ${cards}`);
    }
    reporter.record({
      suite,
      name: 'Category Filter: Hatchbacks (3 Vehicles: 2 Balenos, 1 Swift)',
      status: 'PASSED',
      duration: Date.now() - startT3,
      category: 'Functional',
    });
  } catch (err) {
    reporter.record({
      suite,
      name: 'Category Filter: Hatchbacks (3 Vehicles: 2 Balenos, 1 Swift)',
      status: 'FAILED',
      duration: Date.now() - startT3,
      error: err,
      category: 'Functional',
    });
  }

  // Test 4: Category Filter: SUVs (Fronx & Thar)
  const startT4 = Date.now();
  try {
    await explore.selectCategory('suv');
    const cards = await explore.getVisibleCardsCount();
    if (cards !== 3) {
      throw new Error(`Expected exactly 3 SUVs, found ${cards}`);
    }
    reporter.record({
      suite,
      name: 'Category Filter: SUVs (3 Vehicles: 2 Fronx, 1 Thar)',
      status: 'PASSED',
      duration: Date.now() - startT4,
      category: 'Functional',
    });
  } catch (err) {
    reporter.record({
      suite,
      name: 'Category Filter: SUVs (3 Vehicles: 2 Fronx, 1 Thar)',
      status: 'FAILED',
      duration: Date.now() - startT4,
      error: err,
      category: 'Functional',
    });
  }

  // Test 5: Strict Fleet Rule: Zero Sedans
  const startT5 = Date.now();
  try {
    // Check that no sedan button exists
    const sedanBtn = await driver.findElements({ css: 'button[data-category="sedan"]' });
    if (sedanBtn.length > 0) {
      throw new Error('Found unexpected sedan category button in filter pills!');
    }
    // Search sedan and verify 0 results
    await explore.selectCategory('all');
    await explore.search('sedan');
    const cards = await explore.getVisibleCardsCount();
    if (cards !== 0) {
      throw new Error(`Search for "sedan" should yield 0 vehicles, but found ${cards}`);
    }
    await explore.clearSearch();
    reporter.record({
      suite,
      name: 'Strict Fleet Rule Verification: Zero Sedans In Inventory',
      status: 'PASSED',
      duration: Date.now() - startT5,
      category: 'Functional',
    });
  } catch (err) {
    reporter.record({
      suite,
      name: 'Strict Fleet Rule Verification: Zero Sedans In Inventory',
      status: 'FAILED',
      duration: Date.now() - startT5,
      error: err,
      category: 'Functional',
    });
  }

  // Test 6: Seating Capacity Filter (4 Seats & 7 Seats)
  const startT6 = Date.now();
  try {
    await explore.open();
    await explore.selectSeating('4');
    const cards4 = await explore.getVisibleCardsCount();
    if (cards4 !== 1) {
      throw new Error(`Expected exactly 1 vehicle with 4 seats (Thar), found ${cards4}`);
    }

    await explore.selectSeating('7');
    const cards7 = await explore.getVisibleCardsCount();
    if (cards7 !== 2) {
      throw new Error(`Expected exactly 2 vehicles with 7 seats (Ertiga), found ${cards7}`);
    }

    await explore.selectSeating('all');
    reporter.record({
      suite,
      name: 'Seating Capacity Filter (4 Seats & 7 Seats)',
      status: 'PASSED',
      duration: Date.now() - startT6,
      category: 'Functional',
    });
  } catch (err) {
    reporter.record({
      suite,
      name: 'Seating Capacity Filter (4 Seats & 7 Seats)',
      status: 'FAILED',
      duration: Date.now() - startT6,
      error: err,
      category: 'Functional',
    });
  }

  // Test 7: Price Sorting (Low-to-High & High-to-Low)
  const startT7 = Date.now();
  try {
    await explore.open();
    await explore.selectSort('price-asc');
    let titles = await explore.getCardTitles();
    if (!titles[0].toLowerCase().includes('swift')) {
      throw new Error(`Price asc: expected Swift to be first (lowest price), got "${titles[0]}"`);
    }

    await explore.selectSort('price-desc');
    titles = await explore.getCardTitles();
    if (!titles[0].toLowerCase().includes('thar')) {
      throw new Error(`Price desc: expected Thar to be first (highest price), got "${titles[0]}"`);
    }

    // Reset sort
    await explore.clickReset();
    reporter.record({
      suite,
      name: 'Price Sorting: Ascending (Swift First) & Descending (Thar First)',
      status: 'PASSED',
      duration: Date.now() - startT7,
      category: 'Functional',
    });
  } catch (err) {
    reporter.record({
      suite,
      name: 'Price Sorting: Ascending (Swift First) & Descending (Thar First)',
      status: 'FAILED',
      duration: Date.now() - startT7,
      error: err,
      category: 'Functional',
    });
  }

  // Test 8: Live Text Search (Model & Color)
  const startT8 = Date.now();
  try {
    await explore.open();
    await explore.search('White');
    const whiteCount = await explore.getVisibleCardsCount();
    if (whiteCount !== 3) {
      throw new Error(`Expected 3 White vehicles (Ertiga, Baleno, Fronx), found ${whiteCount}`);
    }

    await explore.search('Ertiga');
    const ertigaCount = await explore.getVisibleCardsCount();
    if (ertigaCount !== 2) {
      throw new Error(`Expected 2 Ertiga vehicles, found ${ertigaCount}`);
    }

    await explore.clickReset();
    reporter.record({
      suite,
      name: 'Live Search Query by Model & Color Term',
      status: 'PASSED',
      duration: Date.now() - startT8,
      category: 'Functional',
    });
  } catch (err) {
    reporter.record({
      suite,
      name: 'Live Search Query by Model & Color Term',
      status: 'FAILED',
      duration: Date.now() - startT8,
      error: err,
      category: 'Functional',
    });
  }

  // Test 9: Vehicle Detail Page Navigation & Multi-Angle Gallery
  const startT9 = Date.now();
  try {
    await detail.open('jh-thar-black-2023');
    const loaded = await detail.isDetailPageLoaded();
    if (!loaded) {
      throw new Error('Vehicle detail page failed to load for jh-thar-black-2023');
    }

    const firstImg = await detail.getMainImageSrc();
    await detail.clickNextPhoto();
    const secondImg = await detail.getMainImageSrc();

    if (firstImg === secondImg) {
      throw new Error('Gallery next arrow did not cycle image source');
    }

    const waUrl = await detail.getWhatsAppUrl();
    if (!waUrl.includes('wa.me/917387614003') || !waUrl.toLowerCase().includes('thar')) {
      throw new Error(`WhatsApp booking URL missing vehicle details: ${waUrl}`);
    }

    const screenshot = await detail.takeScreenshot('03_thar_detail_gallery');
    reporter.record({
      suite,
      name: 'Vehicle Detail Page, Multi-Angle Gallery & WhatsApp Booking CTA',
      status: 'PASSED',
      duration: Date.now() - startT9,
      screenshot,
      category: 'Functional',
    });
  } catch (err) {
    const screenshot = await detail.takeScreenshot('03_detail_fail');
    reporter.record({
      suite,
      name: 'Vehicle Detail Page, Multi-Angle Gallery & WhatsApp Booking CTA',
      status: 'FAILED',
      duration: Date.now() - startT9,
      error: err,
      screenshot,
      category: 'Functional',
    });
  }
}
