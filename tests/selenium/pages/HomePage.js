import { By } from 'selenium-webdriver';
import { BasePage } from './BasePage.js';
import { CONFIG } from '../config/config.js';

export class HomePage extends BasePage {
  constructor(driver) {
    super(driver);
    this.locators = {
      root: 'div[data-testid="home-page"]',
      heroBadge: 'div[class*="heroBadge"] span',
      heroHeading: 'h1[class*="heroHeading"]',
      heroSubtitle: 'p[class*="heroSubtitle"]',
      exploreFleetBtn: 'a[href="/explore-cars"] button',
      whatsAppHeroBtn: 'div[class*="ctaCluster"] a[href^="https://wa.me"]',
      featureCards: 'div[class*="featuresGrid"] div[class*="featureCard"]',
      featuredFleetSection: 'section[aria-label="Featured Rental Fleet"]',
      featuredVehicleCards: 'section[aria-label="Featured Rental Fleet"] article[class*="card"]',
      exploreCompleteShowroomBtn: 'div[class*="viewAllRow"] a[href="/explore-cars"] button',
      processSteps: 'section[aria-label="How Self-Drive Works"] div[class*="stepCard"]',
      serviceHubs: 'div[class*="hubsPills"] div[class*="hubPill"]',
      faqPreviewSection: 'section[aria-label="Frequently Asked Questions Preview"]',
    };
  }

  async open() {
    await this.navigate(CONFIG.routes.home);
    await this.waitForVisible(this.locators.root);
  }

  async getHeroHeading() {
    return await this.getText(this.locators.heroHeading);
  }

  async getHeroBadge() {
    return await this.getText(this.locators.heroBadge);
  }

  async clickExploreFleet() {
    await this.click(this.locators.exploreFleetBtn);
  }

  async getFeaturedVehiclesCount() {
    return await this.countElements(this.locators.featuredVehicleCards);
  }

  async getProcessStepsCount() {
    return await this.countElements(this.locators.processSteps);
  }

  async getServiceHubsCount() {
    return await this.countElements(this.locators.serviceHubs);
  }
}
