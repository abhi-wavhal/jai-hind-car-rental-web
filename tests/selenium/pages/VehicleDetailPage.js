import { By } from 'selenium-webdriver';
import { BasePage } from './BasePage.js';
import { CONFIG } from '../config/config.js';

export class VehicleDetailPage extends BasePage {
  constructor(driver) {
    super(driver);
    this.locators = {
      root: 'div[data-testid="vehicle-detail-page"]',
      breadcrumbs: 'nav[aria-label="Breadcrumbs"]',
      categoryBadge: 'div[class*="badgeOverlay"] span',
      viewAllPhotosBtn: 'button[data-testid="view-all-photos-btn"]',
      galleryPrevBtn: 'button[data-testid="gallery-prev-btn"]',
      galleryNextBtn: 'button[data-testid="gallery-next-btn"]',
      galleryMainImage: 'img[data-testid="gallery-main-image"]',
      thumbnails: 'div[class*="thumbnailStrip"] button',
      lightboxModal: 'div[data-testid="vehicle-lightbox-modal"]',
      lightboxCloseBtn: 'button[data-testid="lightbox-close-btn"]',
      offerPrice: 'span[class*="offerPrice"]',
      listPrice: 'span[class*="listPrice"]',
      whatsAppBookingBtn: 'a[data-testid="detail-whatsapp-cta"]',
      mobileStickyBar: 'div[class*="stickyBottomBar"]',
      notFoundCard: 'div[class*="notFoundCard"]',
    };
  }

  async open(vehicleSlug) {
    await this.navigate(`/cars/${vehicleSlug}`);
    await this.waitForPageReady();
  }

  async isDetailPageLoaded() {
    return await this.isVisible(this.locators.root);
  }

  async isNotFoundDisplayed() {
    return await this.isVisible(this.locators.notFoundCard);
  }

  async getMainImageSrc() {
    return await this.getAttribute(this.locators.galleryMainImage, 'src');
  }

  async clickNextPhoto() {
    const btn = await this.waitForLocated(this.locators.galleryNextBtn);
    await this.driver.executeScript('arguments[0].click();', btn);
    await new Promise((r) => setTimeout(r, 200));
  }

  async clickPrevPhoto() {
    const btn = await this.waitForLocated(this.locators.galleryPrevBtn);
    await this.driver.executeScript('arguments[0].click();', btn);
    await new Promise((r) => setTimeout(r, 200));
  }

  async openLightbox() {
    await this.click(this.locators.viewAllPhotosBtn);
    await this.waitForVisible(this.locators.lightboxModal);
  }

  async closeLightbox() {
    await this.click(this.locators.lightboxCloseBtn);
    await new Promise((r) => setTimeout(r, 200));
  }

  async isLightboxVisible() {
    return await this.isVisible(this.locators.lightboxModal);
  }

  async getWhatsAppUrl() {
    const el = await this.waitForLocated(this.locators.whatsAppBookingBtn);
    return await el.getAttribute('href');
  }
}
