import React, { useMemo, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getVehicleBySlug, getAllVehicles, getWhatsAppEnquiryUrl } from '../utils/vehicleQueries';
import { VehicleGallery } from '../components/vehicle/VehicleGallery/VehicleGallery';
import { VehiclePrice } from '../components/vehicle/VehiclePrice/VehiclePrice';
import { VehicleCard } from '../components/vehicle/VehicleCard/VehicleCard';
import { Badge } from '../components/ui/Badge/Badge';
import { Button } from '../components/ui/Button/Button';
import { GlassPanel } from '../components/ui/GlassPanel/GlassPanel';
import { WhatsAppIcon } from '../components/ui/icons/WhatsAppIcon';
import styles from './VehicleDetailPage.module.css';

export const VehicleDetailPage: React.FC = () => {
  const { vehicleSlug } = useParams<{ vehicleSlug: string }>();

  const vehicle = useMemo(() => {
    return vehicleSlug ? getVehicleBySlug(vehicleSlug) : undefined;
  }, [vehicleSlug]);

  const allVehicles = useMemo(() => getAllVehicles(), []);

  // Compute related vehicles (strictly excluding the current vehicle)
  const relatedVehicles = useMemo(() => {
    if (!vehicle) return [];
    const others = allVehicles.filter((v) => v.id !== vehicle.id);
    // Prioritize vehicles in the same category, then append others to total 3
    const sameCategory = others.filter((v) => v.category === vehicle.category);
    const differentCategory = others.filter((v) => v.category !== vehicle.category);
    return [...sameCategory, ...differentCategory].slice(0, 3);
  }, [vehicle, allVehicles]);

  const whatsAppUrl = vehicle ? getWhatsAppEnquiryUrl(vehicle) : '';

  // Scroll to top on slug change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [vehicleSlug]);

  // Update document title for SEO and accessibility
  useEffect(() => {
    if (vehicle) {
      document.title = `${vehicle.confirmedLabel} — Jai Hind Car Rental Pune`;
    } else {
      document.title = 'Vehicle Not Found — Jai Hind Car Rental Pune';
    }
  }, [vehicle]);

  // 404 / Unknown Vehicle Route State
  if (!vehicle) {
    return (
      <div className={styles.pageRoot}>
        <div className={styles.notFoundWrapper}>
          <GlassPanel level={2} className={styles.notFoundCard}>
            <div className={styles.notFoundIconCircle}>
              <span className="material-symbols-outlined" style={{ fontSize: '3rem' }}>
                directions_car
              </span>
            </div>
            <Badge variant="gold">404 NOT FOUND</Badge>
            <h1 className={styles.notFoundTitle}>Vehicle Not Found</h1>
            <p className={styles.notFoundSubtitle}>
              The vehicle requested (&ldquo;{vehicleSlug}&rdquo;) is not part of our confirmed
              8-car rental fleet in Pune. Please explore our full showroom catalogue below.
            </p>
            <div className={styles.notFoundActions}>
              <Link to="/explore-cars">
                <Button variant="primary" size="md">
                  Explore Available Fleet (8 Cars)
                </Button>
              </Link>
              <Link to="/">
                <Button variant="secondary" size="md">
                  Back to Home
                </Button>
              </Link>
            </div>
          </GlassPanel>
        </div>
      </div>
    );
  }

  // Format fuel label strictly following owner confirmation:
  // Thar is confirmed Diesel; all other 7 vehicles require confirmation during enquiry
  const fuelDisplayLabel =
    vehicle.fuelConfirmationStatus === 'confirmed' && vehicle.fuelType
      ? 'Diesel (Confirmed)'
      : 'Confirm during enquiry';

  return (
    <div className={styles.pageRoot} data-testid="vehicle-detail-page">
      {/* 1. Breadcrumbs Navigation */}
      <nav aria-label="Breadcrumbs" className={styles.breadcrumbs}>
        <Link to="/" className={styles.breadcrumbLink}>
          Home
        </Link>
        <span className={styles.breadcrumbDivider} aria-hidden="true">/</span>
        <Link to="/explore-cars" className={styles.breadcrumbLink}>
          Explore Cars
        </Link>
        <span className={styles.breadcrumbDivider} aria-hidden="true">/</span>
        <span className={styles.breadcrumbCurrent} aria-current="page">
          {vehicle.confirmedLabel}
        </span>
      </nav>

      {/* 2. Main Showroom Hero Grid */}
      <div className={styles.showroomGrid}>
        {/* Left Column: Multi-Angle Interactive Gallery & Rental Assurance */}
        <div className={styles.galleryColumn}>
          <div className={styles.galleryWrapper}>
            <VehicleGallery vehicle={vehicle} priority={true} />
          </div>

          {/* Rental Assurance Panel */}
          <GlassPanel level={2} className={styles.assuranceCard}>
            <h3 className={styles.assuranceTitle}>
              <span className="material-symbols-outlined" style={{ color: 'var(--color-gold-primary)' }}>
                verified
              </span>
              The Jai Hind Self-Drive Standard
            </h3>
            <div className={styles.assuranceGrid}>
              <div className={styles.assuranceItem}>
                <span className={`material-symbols-outlined ${styles.assuranceIcon}`}>
                  schedule
                </span>
                <div>
                  <h4 className={styles.assuranceHeading}>24-Hour Rental Clock</h4>
                  <p className={styles.assuranceDesc}>
                    Strict 12:00 PM noon to 12:00 PM next day billing. Transparent and predictable.
                  </p>
                </div>
              </div>

              <div className={styles.assuranceItem}>
                <span className={`material-symbols-outlined ${styles.assuranceIcon}`}>
                  hub
                </span>
                <div>
                  <h4 className={styles.assuranceHeading}>Pune Service Areas</h4>
                  <p className={styles.assuranceDesc}>
                    Hub pickup and doorstep delivery in Warje, Hinjewadi, Karvenagar, Katraj, Wagholi &amp; Kharadi.
                  </p>
                </div>
              </div>

              <div className={styles.assuranceItem}>
                <span className={`material-symbols-outlined ${styles.assuranceIcon}`}>
                  lock_reset
                </span>
                <div>
                  <h4 className={styles.assuranceHeading}>Security Deposit</h4>
                  <p className={styles.assuranceDesc}>
                    Simple upfront terms with prompt security deposit refund upon vehicle return.
                  </p>
                </div>
              </div>

              <div className={styles.assuranceItem}>
                <span className={`material-symbols-outlined ${styles.assuranceIcon}`}>
                  tune
                </span>
                <div>
                  <h4 className={styles.assuranceHeading}>Top-Model Manual Fleet</h4>
                  <p className={styles.assuranceDesc}>
                    All 8 fleet cars are top-trim manual transmission, sanitized and maintained in-house.
                  </p>
                </div>
              </div>
            </div>
          </GlassPanel>
        </div>

        {/* Right Column: Commercial Pricing & Direct WhatsApp Concierge */}
        <aside className={styles.commercialColumn}>
          <GlassPanel level={2} className={styles.commercialCard}>
            <div className={styles.badgeRow}>
              <Badge variant="gold">PUNE SELF-DRIVE</Badge>
              <Badge variant="subtle">{vehicle.category}</Badge>
              <Badge variant="subtle">{vehicle.seats} SEATS</Badge>
            </div>

            <div className={styles.headerBlock}>
              <h1 className={styles.confirmedTitle}>{vehicle.confirmedLabel}</h1>
              <p className={styles.modelSubtitle}>
                <span
                  className={styles.colorDot}
                  style={{ backgroundColor: vehicle.exteriorColorHex }}
                  aria-hidden="true"
                />
                <span>{vehicle.displayName}</span>
                <span>•</span>
                <span>{vehicle.exteriorColor}</span>
                <span>•</span>
                <span>{vehicle.year} Model</span>
              </p>
            </div>

            {/* Pricing Section */}
            <div className={styles.pricingPanel}>
              <VehiclePrice
                offerPriceINR={vehicle.offerPriceINR}
                listPriceINR={vehicle.listPriceINR}
                rentalDurationHours={24}
                size="lg"
              />
            </div>

            {/* Confirmed Key Specifications Matrix */}
            <div className={styles.specsSection}>
              <h4 className={styles.specsTitle}>Confirmed Vehicle Specifications</h4>
              <div className={styles.specsGrid}>
                <div className={styles.specItem}>
                  <span className={`material-symbols-outlined ${styles.specIcon}`}>group</span>
                  <div className={styles.specContent}>
                    <span className={styles.specLabel}>Seating</span>
                    <span className={styles.specValue}>{vehicle.seats} Passengers</span>
                  </div>
                </div>

                <div className={styles.specItem}>
                  <span className={`material-symbols-outlined ${styles.specIcon}`}>speed</span>
                  <div className={styles.specContent}>
                    <span className={styles.specLabel}>Transmission</span>
                    <span className={styles.specValue}>{vehicle.transmission}</span>
                  </div>
                </div>

                <div className={styles.specItem}>
                  <span className={`material-symbols-outlined ${styles.specIcon}`}>local_gas_station</span>
                  <div className={styles.specContent}>
                    <span className={styles.specLabel}>Fuel Type</span>
                    <span className={styles.specValue}>{fuelDisplayLabel}</span>
                  </div>
                </div>

                <div className={styles.specItem}>
                  <span className={`material-symbols-outlined ${styles.specIcon}`}>calendar_today</span>
                  <div className={styles.specContent}>
                    <span className={styles.specLabel}>Model Year</span>
                    <span className={styles.specValue}>{vehicle.year}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Box */}
            <div className={styles.ctaBox}>
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.whatsappButton}
                aria-label={`Enquire on WhatsApp about renting the ${vehicle.confirmedLabel}`}
                data-testid="detail-whatsapp-cta"
              >
                <Button
                  variant="primary"
                  size="lg"
                  leftIcon={<WhatsAppIcon size={20} />}
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  Enquire on WhatsApp
                </Button>
              </a>
              <p className={styles.ctaSubtext}>
                Opens WhatsApp with prefilled message • Availability confirmed directly
              </p>
              <Link to="/explore-cars" className={styles.allCarsLink}>
                <Button variant="text" size="sm" style={{ width: '100%', justifyContent: 'center' }}>
                  ← Browse All 8 Fleet Vehicles
                </Button>
              </Link>
            </div>
          </GlassPanel>
        </aside>
      </div>

      {/* 3. Related Vehicles Showcase */}
      {relatedVehicles.length > 0 && (
        <section
          className={styles.relatedSection}
          aria-label="Similar Vehicles in Fleet"
          data-testid="related-vehicles-section"
        >
          <div className={styles.relatedHeader}>
            <div>
              <h2 className={styles.relatedTitle}>Explore More From Our Fleet</h2>
              <p className={styles.relatedSubtitle}>
                Discover other pristine self-drive options available in Pune
              </p>
            </div>
            <Link to="/explore-cars">
              <Button variant="secondary" size="md">
                View All Cars
              </Button>
            </Link>
          </div>

          <div className={styles.relatedGrid}>
            {relatedVehicles.map((relVehicle) => (
              <VehicleCard key={relVehicle.id} vehicle={relVehicle} />
            ))}
          </div>
        </section>
      )}

      {/* 4. Mobile Sticky Bottom Action Bar */}
      <aside
        className={styles.mobileStickyBar}
        aria-label="Quick Mobile Booking Action"
        data-testid="mobile-sticky-bar"
      >
        <div className={styles.stickyPrice}>
          <span className={styles.stickyAmount}>
            ₹{vehicle.offerPriceINR.toLocaleString('en-IN')}
          </span>
          <span className={styles.stickyClock}>24 hrs • 12 PM - 12 PM</span>
        </div>
        <a
          href={whatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Enquire on WhatsApp about ${vehicle.confirmedLabel}`}
        >
          <Button variant="primary" size="md" leftIcon={<WhatsAppIcon size={18} />}>
            Enquire Now
          </Button>
        </a>
      </aside>
    </div>
  );
};
