import { By } from 'selenium-webdriver';
import { BasePage } from './BasePage.js';
import { CONFIG } from '../config/config.js';

export class ExploreCarsPage extends BasePage {
  constructor(driver) {
    super(driver);
    this.locators = {
      searchInput: '#carSearchInput',
      clearSearchBtn: 'button[aria-label="Clear search query"]',
      categoryPillsContainer: '#categoryFilterContainer',
      categoryBtn: (cat) => `button[data-category="${cat}"]`,
      seatingSelect: '#filterSeating',
      sortSelect: '#filterSortBy',
      resetBtn: '#resetFiltersBtn',
      countBadge: '#vehicleCountBadge',
      fleetGrid: '#fleetGrid',
      vehicleCards: '#fleetGrid article',
      emptyState: 'div[role="status"]',
      emptyStateResetBtn: 'div[role="status"] button',
    };
  }

  async open() {
    await this.navigate(CONFIG.routes.exploreCars);
    await this.waitForVisible(this.locators.searchInput);
  }

  async search(query) {
    const el = await this.waitForVisible(this.locators.searchInput);
    await this.driver.executeScript((input, val) => {
      const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value')?.set;
      if (setter) {
        setter.call(input, val);
      } else {
        input.value = val;
      }
      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.dispatchEvent(new Event('change', { bubbles: true }));
    }, el, query);
    await new Promise((r) => setTimeout(r, 250)); // reflow
  }

  async clearSearch() {
    const el = await this.waitForVisible(this.locators.searchInput);
    await this.driver.executeScript((input) => {
      const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value')?.set;
      if (setter) {
        setter.call(input, '');
      } else {
        input.value = '';
      }
      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.dispatchEvent(new Event('change', { bubbles: true }));
    }, el);
    if (await this.isVisible(this.locators.clearSearchBtn)) {
      try {
        await this.click(this.locators.clearSearchBtn);
      } catch {}
    }
    await new Promise((r) => setTimeout(r, 250));
  }

  async selectCategory(categoryKey) {
    await this.click(this.locators.categoryBtn(categoryKey));
    await new Promise((r) => setTimeout(r, 200));
  }

  async selectSeating(seats) {
    const el = await this.waitForVisible(this.locators.seatingSelect);
    await this.driver.executeScript((select, val) => {
      select.value = val;
      select.dispatchEvent(new Event('change', { bubbles: true }));
    }, el, String(seats));
    await new Promise((r) => setTimeout(r, 200));
  }

  async selectSort(sortBy) {
    const el = await this.waitForVisible(this.locators.sortSelect);
    await this.driver.executeScript((select, val) => {
      select.value = val;
      select.dispatchEvent(new Event('change', { bubbles: true }));
    }, el, sortBy);
    await new Promise((r) => setTimeout(r, 200));
  }

  async clickReset() {
    if (await this.isVisible(this.locators.resetBtn)) {
      await this.click(this.locators.resetBtn);
    } else if (await this.isVisible(this.locators.emptyStateResetBtn)) {
      await this.click(this.locators.emptyStateResetBtn);
    } else {
      await this.selectCategory('all');
      await this.selectSeating('all');
      await this.selectSort('default');
      await this.clearSearch();
    }
    await new Promise((r) => setTimeout(r, 200));
  }

  async getCountBadgeText() {
    return await this.getText(this.locators.countBadge);
  }

  async getVisibleCardsCount() {
    return await this.countElements(this.locators.vehicleCards);
  }

  async getCardTitles() {
    const titles = [];
    const elements = await this.driver.findElements(By.css(`${this.locators.vehicleCards} h3`));
    for (const el of elements) {
      titles.push((await el.getText()).trim());
    }
    return titles;
  }

  async clickVehicleDetails(vehicleSlug) {
    const detailLink = `#fleetGrid a[href*="/cars/${vehicleSlug}"]`;
    await this.click(detailLink);
  }

  async isEmptyStateVisible() {
    return await this.isVisible(this.locators.emptyState);
  }
}
