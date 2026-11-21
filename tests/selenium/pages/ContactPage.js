import { By } from 'selenium-webdriver';
import { BasePage } from './BasePage.js';
import { CONFIG } from '../config/config.js';

export class ContactPage extends BasePage {
  constructor(driver) {
    super(driver);
    this.locators = {
      root: 'div[data-testid="contact-page"]',
      form: 'form[data-testid="contact-form"]',
      fullName: '#fullName',
      phoneNumber: '#phoneNumber',
      vehicleSelect: '#vehicleSelect',
      preferredDate: '#preferredDate',
      messageNotes: '#messageNotes',
      submitBtn: 'form[data-testid="contact-form"] button[type="submit"]',
      fullNameError: '#fullName + p, #fullName ~ p',
      phoneNumberError: '#phoneNumber + p, #phoneNumber ~ p',
      whatsappLink: 'a[data-testid="contact-whatsapp-link"]',
      telLink: 'a[data-testid="contact-tel-link"]',
      emailLink: 'a[data-testid="contact-email-link"]',
      instagramLink: 'a[data-testid="contact-instagram-link"]',
      serviceHubChips: 'div[class*="hubsList"] div[class*="hubChip"]',
    };
  }

  async open() {
    await this.navigate(CONFIG.routes.contact);
    await this.waitForVisible(this.locators.root);
  }

  async fillForm({ fullName = '', phoneNumber = '', vehicle = '', date = '', message = '' }) {
    if (fullName !== undefined) {
      await this.type(this.locators.fullName, fullName);
    }
    if (phoneNumber !== undefined) {
      await this.type(this.locators.phoneNumber, phoneNumber);
    }
    if (vehicle) {
      const el = await this.waitForVisible(this.locators.vehicleSelect);
      await el.sendKeys(vehicle);
    }
    if (date) {
      const el = await this.waitForVisible(this.locators.preferredDate);
      await el.sendKeys(date);
    }
    if (message) {
      await this.type(this.locators.messageNotes, message);
    }
  }

  async submit() {
    await this.click(this.locators.submitBtn);
    await new Promise((r) => setTimeout(r, 200));
  }

  async getFullNameError() {
    try {
      const el = await this.waitForLocated(this.locators.fullNameError, 1500);
      return (await el.getText()).trim();
    } catch {
      return '';
    }
  }

  async getPhoneNumberError() {
    try {
      const el = await this.waitForLocated(this.locators.phoneNumberError, 1500);
      return (await el.getText()).trim();
    } catch {
      return '';
    }
  }

  async getDirectChannels() {
    const wa = await this.getAttribute(this.locators.whatsappLink, 'href');
    const tel = await this.getAttribute(this.locators.telLink, 'href');
    const mail = await this.getAttribute(this.locators.emailLink, 'href');
    const insta = await this.getAttribute(this.locators.instagramLink, 'href');
    return { wa, tel, mail, insta };
  }

  async getHubsCount() {
    return await this.countElements(this.locators.serviceHubChips);
  }
}
