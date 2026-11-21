import { By } from 'selenium-webdriver';
import { BasePage } from './BasePage.js';

export class FooterComponent extends BasePage {
  constructor(driver) {
    super(driver);
    this.locators = {
      footer: 'footer#footer',
      brandLink: 'footer a[aria-label="Jai Hind Car Rental Home"]',
      instagramLink: 'footer a[aria-label="Follow Jai Hind Self Drive on Instagram"]',
      phoneLink: 'footer a[href^="tel:"]',
      whatsappLink: 'footer a[href^="https://wa.me"]',
      emailLink: 'footer a[href^="mailto:"]',
      serviceHubs: 'footer ul[class*="hubGrid"] li',
      navLinks: 'footer ul[class*="navList"] a',
      copyright: 'footer p[class*="copyright"]',
    };
  }

  async isFooterVisible() {
    return await this.isVisible(this.locators.footer);
  }

  async getHubsCount() {
    return await this.countElements(this.locators.serviceHubs);
  }

  async clickFooterNavLink(linkText) {
    const links = await this.driver.findElements(By.css(this.locators.navLinks));
    for (const link of links) {
      const text = (await link.getText()).trim();
      if (text.toLowerCase() === linkText.toLowerCase()) {
        await this.driver.executeScript("arguments[0].scrollIntoView({ behavior: 'instant', block: 'center' });", link);
        await link.click();
        return;
      }
    }
    throw new Error(`Footer nav link with text "${linkText}" not found.`);
  }

  async getCopyrightText() {
    return await this.getText(this.locators.copyright);
  }
}
