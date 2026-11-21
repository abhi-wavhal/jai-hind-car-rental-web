import { By } from 'selenium-webdriver';
import { BasePage } from './BasePage.js';
import { CONFIG } from '../config/config.js';

export class FaqsPage extends BasePage {
  constructor(driver) {
    super(driver);
    this.locators = {
      root: 'div[data-testid="faqs-page"]',
      tabButtons: 'div[role="tablist"] button[role="tab"]',
      accordionTriggers: 'button[class*="accordionTrigger"]',
      accordionPanels: 'div[class*="accordionContent"]',
      bottomWhatsAppBtn: 'div[class*="bottomCard"] a[href^="https://wa.me"]',
    };
  }

  async open() {
    await this.navigate(CONFIG.routes.faqs);
    await this.waitForVisible(this.locators.root);
  }

  async selectCategory(categoryLabel) {
    const tabs = await this.driver.findElements(By.css(this.locators.tabButtons));
    for (const tab of tabs) {
      const text = (await tab.getText()).trim();
      if (text.toLowerCase().includes(categoryLabel.toLowerCase())) {
        await tab.click();
        await new Promise((r) => setTimeout(r, 200));
        return;
      }
    }
    throw new Error(`FAQ tab with text "${categoryLabel}" not found.`);
  }

  async getFaqCount() {
    return await this.countElements(this.locators.accordionTriggers);
  }

  async toggleFaq(index) {
    const triggers = await this.driver.findElements(By.css(this.locators.accordionTriggers));
    if (triggers[index]) {
      await triggers[index].click();
      await new Promise((r) => setTimeout(r, 200));
    } else {
      throw new Error(`FAQ trigger at index ${index} not found.`);
    }
  }

  async isFaqExpanded(index) {
    const triggers = await this.driver.findElements(By.css(this.locators.accordionTriggers));
    if (triggers[index]) {
      const val = await triggers[index].getAttribute('aria-expanded');
      return val === 'true';
    }
    return false;
  }
}
