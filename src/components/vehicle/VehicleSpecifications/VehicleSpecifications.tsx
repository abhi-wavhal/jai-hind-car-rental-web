import React from 'react';
import { FuelType, FuelConfirmationStatus, TransmissionType } from '../../../types/vehicle';
import styles from './VehicleSpecifications.module.css';

export interface VehicleSpecificationsProps {
  /** Seating capacity */
  seats: number;
  /** Transmission type */
  transmission: TransmissionType;
  /** Powertrain fuel type */
  fuelType: FuelType;
  /** Confirmation state of fuel type */
  fuelConfirmationStatus: FuelConfirmationStatus;
  /** Model year */
  year: number;
  /** Named exterior paint color */
  exteriorColor: string;
  /** Hex color for swatch dot */
  exteriorColorHex?: string;
  /** Layout mode */
  variant?: 'compact' | 'detailed';
  /** Optional custom CSS class */
  className?: string;
}

export const VehicleSpecifications: React.FC<VehicleSpecificationsProps> = ({
  seats,
  transmission,
  fuelType,
  fuelConfirmationStatus,
  year,
  exteriorColor,
  exteriorColorHex,
  variant = 'compact',
  className = '',
}) => {
  // Format fuel display text respectfully and accurately per owner confirmed data
  const getFuelDisplay = () => {
    if (fuelConfirmationStatus === 'confirmed' && fuelType === 'diesel') {
      return {
        label: 'Diesel',
        isPending: false,
        title: 'Confirmed diesel powertrain',
      };
    }
    return {
      label: 'Petrol / CNG',
      isPending: true,
      title: 'Fuel variant: Petrol/CNG — please confirm the specific vehicle variant with us.',
    };
  };

  const fuel = getFuelDisplay();

  return (
    <div className={`${styles.specGrid} ${styles[variant]} ${className}`} aria-label="Vehicle Specifications">
      {/* 1. Seating Capacity */}
      <div className={styles.chip} title={`${seats} Passenger Seats`}>
        <span className="material-symbols-outlined" aria-hidden="true">
          airline_seat_recline_normal
        </span>
        <span className={styles.chipLabel}>{seats} Seats</span>
      </div>

      {/* 2. Transmission */}
      <div className={styles.chip} title="Manual Transmission">
        <span className="material-symbols-outlined" aria-hidden="true">
          settings
        </span>
        <span className={styles.chipLabel}>{transmission}</span>
      </div>

      {/* 3. Fuel Type (Confirmed vs Pending) */}
      <div
        className={`${styles.chip} ${fuel.isPending ? styles.pendingChip : styles.confirmedChip}`}
        title={fuel.title}
      >
        <span className="material-symbols-outlined" aria-hidden="true">
          local_gas_station
        </span>
        <span className={styles.chipLabel}>{fuel.label}</span>
        {fuel.isPending && (
          <span className={styles.pendingBadge} aria-label="Pending vehicle allocation confirmation">
            *
          </span>
        )}
      </div>

      {/* 4. Model Year & Exterior Color */}
      <div className={styles.chip} title={`${exteriorColor} • Model Year ${year}`}>
        {exteriorColorHex ? (
          <span
            className={styles.colorDot}
            style={{ backgroundColor: exteriorColorHex }}
            aria-hidden="true"
          />
        ) : (
          <span className="material-symbols-outlined" aria-hidden="true">
            palette
          </span>
        )}
        <span className={styles.chipLabel}>
          {year} • {exteriorColor.split(' ')[0]}
        </span>
      </div>
    </div>
  );
};

