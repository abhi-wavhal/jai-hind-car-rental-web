import { describe, it, expect } from 'vitest';
import {
  getAllVehicles,
  getVehicleById,
  getVehicleBySlug,
  getVehiclesByCategory,
  getVehiclesByModel,
  getWhatsAppEnquiryUrl,
  CONCIERGE_WHATSAPP_NUMBER,
} from './vehicleQueries';

describe('Jai Hind Car Rental — Fleet Query & Concierge Utilities', () => {
  it('returns all eight vehicles sorted by displayOrder', () => {
    const vehicles = getAllVehicles();
    expect(vehicles).toHaveLength(8);

    for (let i = 0; i < vehicles.length - 1; i++) {
      expect(vehicles[i].displayOrder).toBeLessThanOrEqual(vehicles[i + 1].displayOrder);
    }
  });

  it('retrieves vehicles by unique ID', () => {
    const thar = getVehicleById('jh-thar-black-2023');
    expect(thar).toBeDefined();
    expect(thar?.model).toBe('Thar');
    expect(thar?.exteriorColor).toBe('Black');

    const notFound = getVehicleById('non-existent-id');
    expect(notFound).toBeUndefined();
  });

  it('retrieves vehicles by URL slug and simplified alias', () => {
    const ertigaWhite = getVehicleBySlug('maruti-ertiga-white');
    expect(ertigaWhite).toBeDefined();
    expect(ertigaWhite?.exteriorColor).toBe('White');
    expect(ertigaWhite?.seats).toBe(7);

    const ertigaSimplified = getVehicleBySlug('ertiga-white');
    expect(ertigaSimplified).toBeDefined();
    expect(ertigaSimplified?.id).toBe(ertigaWhite?.id);

    const notFound = getVehicleBySlug('unknown-slug');
    expect(notFound).toBeUndefined();
  });

  it('filters vehicles by category', () => {
    const mpvs = getVehiclesByCategory('Premium MPV');
    expect(mpvs).toHaveLength(2);

    const rugged = getVehiclesByCategory('Rugged SUV');
    expect(rugged).toHaveLength(1);
    expect(rugged[0].model).toBe('Thar');
  });

  it('filters vehicles by model name', () => {
    const balenos = getVehiclesByModel('Baleno');
    expect(balenos).toHaveLength(2);

    const fronxList = getVehiclesByModel('Fronx');
    expect(fronxList).toHaveLength(2);
  });

  it('constructs an authentic WhatsApp Concierge URL with verified phone number and message', () => {
    const swift = getVehicleBySlug('maruti-swift-red')!;
    const url = getWhatsAppEnquiryUrl(swift);

    expect(url).toContain(`https://wa.me/${CONCIERGE_WHATSAPP_NUMBER}`);
    expect(url).toContain(encodeURIComponent('Red Swift (2022)'));
    expect(url).toContain(encodeURIComponent('Please confirm availability and rental details.'));
  });
});

