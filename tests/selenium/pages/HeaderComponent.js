import { By } from 'selenium-webdriver';
import { BasePage } from './BasePage.js';

export class HeaderComponent extends BasePage {
  constructor(driver) {
    super(driver);
    this.locators = {
      header: 'header',
      brandLink: 'header a[aria-label="Jai Hind Car Rental Home"]',
      desktopNav: 'nav[aria-label="Main Navigation"]',
      navLinks: 'nav[aria-label="Main Navigation"] a',
      themeToggleBtn: 'button[data-testid="theme-toggle-btn"]',
      desktopCta: 'header a[href^="https://wa.me"]',
      hamburgerBtn: 'button[aria-controls="mobile-drawer"]',
      mobileDrawer: '#mobile-drawer',
      mobileNavLinks: '#mobile-drawer nav a',
      mobileCloseBtn: 'button[aria-label="Close drawer menu"]',
    };
  }

  async clickBrand() {
    await this.click(this.locators.brandLink);
  }

  async clickNavLink(linkText) {
    const links = await this.driver.findElements(By.css(this.locators.navLinks));
    for (const link of links) {
      const text = (await link.getText()).trim();
      if (text.toLowerCase() === linkText.toLowerCase()) {
        await link.click();
        return;
      }
    }
    throw new Error(`Nav link with text "${linkText}" not found in header.`);
  }

  async clickThemeToggle() {
    await this.click(this.locators.themeToggleBtn);
    await new Promise((r) => setTimeout(r, 350)); // Allow theme transition
  }

  async openMobileMenu() {
    const isExpanded = await this.getAttribute(this.locators.hamburgerBtn, 'aria-expanded');
    if (isExpanded !== 'true') {
      await this.click(this.locators.hamburgerBtn);
      await this.waitForVisible(this.locators.mobileDrawer);
    }
  }

  async closeMobileMenu() {
    const isExpanded = await this.getAttribute(this.locators.hamburgerBtn, 'aria-expanded');
    if (isExpanded === 'true') {
      await this.click(this.locators.mobileCloseBtn);
      await new Promise((r) => setTimeout(r, 200));
    }
  }

  async clickMobileNavLink(linkText) {
    await this.openMobileMenu();
    const links = await this.driver.findElements(By.css(this.locators.mobileNavLinks));
    for (const link of links) {
      const text = (await link.getText()).trim();
      if (text.toLowerCase().includes(linkText.toLowerCase())) {
        await link.click();
        return;
      }
    }
    throw new Error(`Mobile nav link with text "${linkText}" not found in drawer.`);
  }

  async isMobileMenuOpen() {
    return await this.isVisible(this.locators.mobileDrawer);
  }
}
