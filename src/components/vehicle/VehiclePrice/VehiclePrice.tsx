import React from 'react';
import { formatINR, calculateSavings } from '../../../utils/currency';
import styles from './VehiclePrice.module.css';

export interface VehiclePriceProps {
  /** Promotional offer rate per 24-hour rental */
  offerPriceINR: number;
  /** Standard catalog list price */
  listPriceINR: number;
  /** Rental period in hours (default: 24) */
  rentalDurationHours?: number;
  /** Size variant */
  size?: 'sm' | 'md' | 'lg';
  /** Optional custom CSS class */
  className?: string;
  /** Whether to show the savings pill badge */
  showSavings?: boolean;
}

export const VehiclePrice: React.FC<VehiclePriceProps> = ({
  offerPriceINR,
  listPriceINR,
  rentalDurationHours = 24,
  size = 'md',
  className = '',
  showSavings = true,
}) => {
  const { savingsINR, discountPercent } = calculateSavings(listPriceINR, offerPriceINR);

  return (
    <div className={`${styles.priceContainer} ${styles[size]} ${className}`}>
      {/* Upper Row: List Price + Savings Badge */}
      <div className={styles.topRow}>
        {listPriceINR > offerPriceINR && (
          <span className={styles.listPrice} aria-label={`Original list price: ${formatINR(listPriceINR)}`}>
            {formatINR(listPriceINR)}
          </span>
        )}
        {showSavings && savingsINR > 0 && (
          <span className={styles.savingsBadge} aria-label={`Save ${formatINR(savingsINR)} (${discountPercent}% off)`}>
            Save {formatINR(savingsINR)}
          </span>
        )}
      </div>

      {/* Main Pricing Row */}
      <div className={styles.mainRow}>
        <span className={styles.offerPrice} aria-label={`Offer price: ${formatINR(offerPriceINR)} per 24 hours`}>
          {formatINR(offerPriceINR)}
        </span>
        <span className={styles.durationSuffix}>
          / {rentalDurationHours} hrs
        </span>
      </div>

      {/* Rental Clock & Period Disclaimer */}
      <div className={styles.rentalBasis}>
        <span>Price per 24-hour rental</span>
        <span className={styles.basisDot} aria-hidden="true">•</span>
        <span>12 PM to 12 PM</span>
      </div>
    </div>
  );
};

