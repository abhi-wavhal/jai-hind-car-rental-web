import React from 'react';
import { Link } from 'react-router-dom';
import { Vehicle } from '../../../types/vehicle';
import { getWhatsAppEnquiryUrl } from '../../../utils/vehicleQueries';
import { VehicleGallery } from '../VehicleGallery/VehicleGallery';
import { VehiclePrice } from '../VehiclePrice/VehiclePrice';
import { VehicleSpecifications } from '../VehicleSpecifications/VehicleSpecifications';
import { Button } from '../../ui/Button/Button';
import { WhatsAppIcon } from '../../ui/icons/WhatsAppIcon';
import styles from './VehicleCard.module.css';

export interface VehicleCardProps {
  vehicle: Vehicle;
  priority?: boolean;
  className?: string;
}

export const VehicleCard: React.FC<VehicleCardProps> = ({
  vehicle,
  priority = false,
  className = '',
}) => {
  const whatsAppUrl = getWhatsAppEnquiryUrl(vehicle);

  return (
    <article
      className={`${styles.card} ${className}`}
      aria-labelledby={`vehicle-title-${vehicle.id}`}
      data-testid={`vehicle-card-${vehicle.id}`}
    >
      {/* 1. Multi-Angle Vehicle Gallery with In-Card Navigator & Lightbox */}
      <VehicleGallery
        vehicle={vehicle}
        priority={priority}
      />

      {/* 2. Card Content Body */}
      <div className={styles.content}>
        {/* Header Block: Model Name & Exterior Paint */}
        <div className={styles.headerBlock}>
          <div className={styles.confirmedPill} aria-label={`Owner confirmed vehicle: ${vehicle.confirmedLabel}`}>
            {vehicle.confirmedLabel}
          </div>
          <h3 id={`vehicle-title-${vehicle.id}`} className={styles.title}>
            {vehicle.displayName}
          </h3>
          <p className={styles.subtitle}>
            <span
              className={styles.colorIndicator}
              style={{ backgroundColor: vehicle.exteriorColorHex }}
              aria-hidden="true"
            />
            <span>{vehicle.exteriorColor}</span>
            <span className={styles.separator} aria-hidden="true">•</span>
            <span>{vehicle.year} Model</span>
          </p>
        </div>

        {/* 3. Specifications Matrix */}
        <div className={styles.specSection}>
          <VehicleSpecifications
            seats={vehicle.seats}
            transmission={vehicle.transmission}
            fuelType={vehicle.fuelType}
            fuelConfirmationStatus={vehicle.fuelConfirmationStatus}
            year={vehicle.year}
            exteriorColor={vehicle.exteriorColor}
            exteriorColorHex={vehicle.exteriorColorHex}
            variant="compact"
          />
        </div>

        {/* 4. Pricing Block */}
        <div className={styles.priceSection}>
          <VehiclePrice
            offerPriceINR={vehicle.offerPriceINR}
            listPriceINR={vehicle.listPriceINR}
            rentalDurationHours={vehicle.rentalDurationHours}
            size="md"
          />
        </div>

        {/* 5. Direct Action Controls */}
        <div className={styles.actionsRow}>
          {/* Primary Action: Direct WhatsApp Concierge Enquiry */}
          <a
            href={whatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.whatsappAction}
            aria-label={`Enquire on WhatsApp about renting the ${vehicle.displayName} in ${vehicle.exteriorColor}`}
            data-testid={`whatsapp-cta-${vehicle.id}`}
          >
            <Button
              variant="primary"
              size="md"
              leftIcon={<WhatsAppIcon size={18} />}
              className={styles.fullWidthButton}
            >
              Enquire on WhatsApp
            </Button>
          </a>

          {/* Secondary Action: View Details link to /cars/:slug */}
          <Link
            to={`/cars/${vehicle.slug}`}
            className={styles.detailsAction}
            aria-label={`View full details for ${vehicle.displayName}`}
          >
            <Button
              variant="secondary"
              size="md"
              className={styles.detailsButton}
            >
              Details
            </Button>
          </Link>
        </div>
      </div>
    </article>
  );
};
