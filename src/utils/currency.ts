/**
 * Jai Hind Car Rental — Currency & Number Formatting
 * Formats Indian Rupee (INR) amounts using official Indian numbering conventions.
 */

const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

/**
 * Formats a numeric INR value into Indian standard currency string (e.g. 3499 -> "₹3,499").
 */
export function formatINR(amount: number): string {
  if (typeof amount !== 'number' || Number.isNaN(amount)) {
    return '₹0';
  }
  return inrFormatter.format(amount);
}

/**
 * Calculates financial savings between standard list price and active promotional offer price.
 */
export function calculateSavings(listPrice: number, offerPrice: number): {
  savingsINR: number;
  discountPercent: number;
} {
  if (listPrice <= offerPrice || listPrice <= 0) {
    return { savingsINR: 0, discountPercent: 0 };
  }
  const savingsINR = listPrice - offerPrice;
  const discountPercent = Math.round((savingsINR / listPrice) * 100);
  return { savingsINR, discountPercent };
}

