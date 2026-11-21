import { describe, it, expect } from 'vitest';
import { VEHICLES, MODEL_SPECIFICATIONS } from './vehicles';

describe('Jai Hind Car Rental — Fleet Data Integrity & Specifications', () => {
  it('contains exactly eight confirmed physical vehicles', () => {
    expect(VEHICLES).toHaveLength(8);
  });

  it('guarantees every vehicle has a unique ID and unique slug', () => {
    const ids = VEHICLES.map((v) => v.id);
    const slugs = VEHICLES.map((v) => v.slug);

    const uniqueIds = new Set(ids);
    const uniqueSlugs = new Set(slugs);

    expect(uniqueIds.size).toBe(8);
    expect(uniqueSlugs.size).toBe(8);
  });

  it('contains exactly the eight confirmed model and color combinations', () => {
    const fleetSignatures = VEHICLES.map((v) => `${v.make} ${v.model} (${v.exteriorColor}, ${v.year})`);

    expect(fleetSignatures).toContain('Maruti Suzuki Ertiga (White, 2026)');
    expect(fleetSignatures).toContain('Maruti Suzuki Ertiga (Black, 2026)');
    expect(fleetSignatures).toContain('Maruti Suzuki Baleno (Black, 2026)');
    expect(fleetSignatures).toContain('Maruti Suzuki Baleno (White, 2026)');
    expect(fleetSignatures).toContain('Maruti Suzuki Fronx (White, 2026)');
    expect(fleetSignatures).toContain('Maruti Suzuki Fronx (Black, 2026)');
    expect(fleetSignatures).toContain('Mahindra Thar (Black, 2023)');
    expect(fleetSignatures).toContain('Maruti Suzuki Swift (Red, 2022)');
  });

  it('verifies all eight vehicles have 100% Manual transmission', () => {
    VEHICLES.forEach((vehicle) => {
      expect(vehicle.transmission).toBe('Manual');
    });
  });

  it('verifies exact certified seating capacities per vehicle model', () => {
    VEHICLES.forEach((vehicle) => {
      if (vehicle.model === 'Ertiga') {
        expect(vehicle.seats).toBe(7);
      } else if (vehicle.model === 'Thar') {
        expect(vehicle.seats).toBe(4);
      } else {
        expect(vehicle.seats).toBe(5); // Baleno, Fronx, Swift
      }
    });
  });

  it('enforces strict fuel confirmation rules: Thar is diesel, others are null pending confirmation', () => {
    const thar = VEHICLES.find((v) => v.model === 'Thar');
    expect(thar).toBeDefined();
    expect(thar?.fuelType).toBe('diesel');
    expect(thar?.fuelConfirmationStatus).toBe('confirmed');

    const otherVehicles = VEHICLES.filter((v) => v.model !== 'Thar');
    expect(otherVehicles).toHaveLength(7);

    otherVehicles.forEach((vehicle) => {
      expect(vehicle.fuelType).toBeNull();
      expect(vehicle.fuelConfirmationStatus).toBe('pending');
    });
  });

  it('verifies confirmed 24-hour rental pricing for all five model lines', () => {
    const priceTable: Record<string, { list: number; offer: number }> = {
      Ertiga: { list: 3999, offer: 3499 },
      Baleno: { list: 2799, offer: 2499 },
      Fronx: { list: 2799, offer: 2499 },
      Thar: { list: 5499, offer: 4999 },
      Swift: { list: 2499, offer: 2199 },
    };

    VEHICLES.forEach((vehicle) => {
      const expected = priceTable[vehicle.model];
      expect(vehicle.listPriceINR).toBe(expected.list);
      expect(vehicle.offerPriceINR).toBe(expected.offer);
      expect(vehicle.rentalDurationHours).toBe(24);
      expect(vehicle.pickupTime).toBe('12:00 PM');
      expect(vehicle.returnTime).toBe('12:00 PM (Next Day)');
    });
  });

  it('verifies shared model specifications map accurately to model definitions', () => {
    expect(MODEL_SPECIFICATIONS.Ertiga.seats).toBe(7);
    expect(MODEL_SPECIFICATIONS.Thar.seats).toBe(4);
    expect(MODEL_SPECIFICATIONS.Baleno.seats).toBe(5);
    expect(MODEL_SPECIFICATIONS.Fronx.seats).toBe(5);
    expect(MODEL_SPECIFICATIONS.Swift.seats).toBe(5);
  });

  it('verifies every vehicle has a multi-angle photo gallery with at least 3 distinct views', () => {
    VEHICLES.forEach((vehicle) => {
      expect(vehicle.images.gallery).toBeDefined();
      expect(Array.isArray(vehicle.images.gallery)).toBe(true);
      expect(vehicle.images.gallery!.length).toBeGreaterThanOrEqual(3);

      // Verify gallery items structure
      vehicle.images.gallery!.forEach((photo, index) => {
        expect(photo.id).toBeTruthy();
        expect(photo.src).toMatch(/^\/images\/vehicles\//);
        expect(photo.angle).toBeTruthy();
        expect(photo.angleLabel).toBeTruthy();
        expect(photo.order).toBe(index + 1);
      });

      // Verify first photo is primary
      expect(vehicle.images.gallery![0].isPrimary).toBe(true);
      expect(vehicle.images.primary).toBe(vehicle.images.gallery![0].src);
    });
  });
});

