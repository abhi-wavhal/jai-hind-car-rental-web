import React from 'react';
import { Vehicle } from '../../../types/vehicle';
import { VehicleCard } from '../VehicleCard/VehicleCard';
import styles from './VehicleGrid.module.css';

export interface VehicleGridProps {
  vehicles: Vehicle[];
  className?: string;
  emptyMessage?: string;
}

export const VehicleGrid: React.FC<VehicleGridProps> = ({
  vehicles,
  className = '',
  emptyMessage = 'No vehicles found matching current criteria.',
}) => {
  if (vehicles.length === 0) {
    return (
      <div className={styles.emptyState}>
        <span className="material-symbols-outlined" style={{ fontSize: '3rem' }}>
          no_crash
        </span>
        <p className={styles.emptyMessage}>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className={`${styles.grid} ${className}`} role="feed" aria-label="Jai Hind Car Rental Fleet">
      {vehicles.map((vehicle, index) => (
        <VehicleCard
          key={vehicle.id}
          vehicle={vehicle}
          priority={index < 3}
        />
      ))}
    </div>
  );
};

