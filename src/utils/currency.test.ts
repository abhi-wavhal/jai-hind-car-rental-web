import { describe, it, expect } from 'vitest';
import { formatINR, calculateSavings } from './currency';

describe('Jai Hind Car Rental — Currency & Number Formatting Utility', () => {
  it('formats positive integers into standard Indian Rupee notation', () => {
    // Note: Node's Intl may insert non-breaking space or standard space depending on environment
    const formatted = formatINR(3499);
    expect(formatted).toMatch(/₹\s?3,499/);

    expect(formatINR(4999)).toMatch(/₹\s?4,999/);
    expect(formatINR(2499)).toMatch(/₹\s?2,499/);
    expect(formatINR(2199)).toMatch(/₹\s?2,199/);
    expect(formatINR(100000)).toMatch(/₹\s?1,00,000/);
  });

  it('handles zero gracefully', () => {
    expect(formatINR(0)).toMatch(/₹\s?0/);
  });

  it('handles NaN and non-number inputs gracefully without crashing', () => {
    expect(formatINR(NaN)).toBe('₹0');
    // @ts-expect-error test invalid parameter type
    expect(formatINR('invalid')).toBe('₹0');
  });

  it('calculates savings and discount percentage correctly', () => {
    // Ertiga: 3999 -> 3499 (500 off, ~13%)
    const ertigaSavings = calculateSavings(3999, 3499);
    expect(ertigaSavings.savingsINR).toBe(500);
    expect(ertigaSavings.discountPercent).toBe(13);

    // Thar: 5499 -> 4999 (500 off, ~9%)
    const tharSavings = calculateSavings(5499, 4999);
    expect(tharSavings.savingsINR).toBe(500);
    expect(tharSavings.discountPercent).toBe(9);

    // Baleno / Fronx: 2799 -> 2499 (300 off, ~11%)
    const balenoSavings = calculateSavings(2799, 2499);
    expect(balenoSavings.savingsINR).toBe(300);
    expect(balenoSavings.discountPercent).toBe(11);

    // Swift: 2499 -> 2199 (300 off, ~12%)
    const swiftSavings = calculateSavings(2499, 2199);
    expect(swiftSavings.savingsINR).toBe(300);
    expect(swiftSavings.discountPercent).toBe(12);
  });

  it('returns zero savings if offer price is equal to or greater than list price', () => {
    expect(calculateSavings(2500, 2500)).toEqual({ savingsINR: 0, discountPercent: 0 });
    expect(calculateSavings(2000, 2500)).toEqual({ savingsINR: 0, discountPercent: 0 });
  });
});

