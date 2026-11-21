import React, { useState, useMemo } from 'react';
import { getAllVehicles } from '../utils/vehicleQueries';
import { VehicleGrid } from '../components/vehicle/VehicleGrid/VehicleGrid';
import { VehiclePrice } from '../components/vehicle/VehiclePrice/VehiclePrice';
import { VehicleSpecifications } from '../components/vehicle/VehicleSpecifications/VehicleSpecifications';
import { useTheme } from '../context/ThemeContext';
import { Button } from '../components/ui/Button/Button';
import { Badge } from '../components/ui/Badge/Badge';
import { GlassPanel } from '../components/ui/GlassPanel/GlassPanel';
import styles from './FleetPreview.module.css';

export const FleetPreview: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const allVehicles = useMemo(() => getAllVehicles(), []);

  const searchParams = useMemo(() => {
    if (typeof window !== 'undefined') {
      return new URLSearchParams(window.location.search);
    }
    return new URLSearchParams();
  }, []);

  const singleSlug = searchParams.get('single');
  const focusMode = searchParams.get('focus'); // 'pricing' | 'fuel' | null
  const hoverSim = searchParams.get('hover') === 'true';

  const [selectedCategory, setSelectedCategory] = useState<string>(() => {
    const urlCat = searchParams.get('filter');
    return urlCat || 'all';
  });

  const categories: { key: string; label: string; count: number }[] = useMemo(() => {
    return [
      { key: 'all', label: 'All Fleet', count: allVehicles.length },
      {
        key: 'mpv',
        label: '7-Seater MPVs',
        count: allVehicles.filter((v) => v.category === 'Premium MPV').length,
      },
      {
        key: 'hatchback',
        label: 'Hatchbacks',
        count: allVehicles.filter(
          (v) => v.category === 'Premium Hatchback' || v.category === 'Compact Hatchback'
        ).length,
      },
      {
        key: 'suv',
        label: 'Compact SUVs',
        count: allVehicles.filter((v) => v.category === 'Compact Urban SUV').length,
      },
      {
        key: 'thar',
        label: 'Mahindra Thar',
        count: allVehicles.filter((v) => v.model === 'Thar').length,
      },
    ];
  }, [allVehicles]);

  const filteredVehicles = useMemo(() => {
    if (singleSlug) {
      const match = allVehicles.filter((v) => v.slug === singleSlug);
      if (match.length > 0) return match;
    }
    if (selectedCategory === 'all') return allVehicles;
    if (selectedCategory === 'mpv') return allVehicles.filter((v) => v.category === 'Premium MPV');
    if (selectedCategory === 'hatchback')
      return allVehicles.filter(
        (v) => v.category === 'Premium Hatchback' || v.category === 'Compact Hatchback'
      );
    if (selectedCategory === 'suv')
      return allVehicles.filter((v) => v.category === 'Compact Urban SUV');
    if (selectedCategory === 'thar')
      return allVehicles.filter((v) => v.model === 'Thar');
    return allVehicles;
  }, [allVehicles, selectedCategory, singleSlug]);

  return (
    <div className={styles.previewRoot}>
      {/* Dev Preview Top Bar Notice */}
      <div className={styles.devBanner}>
        <div className={styles.bannerContent}>
          <span className={styles.devTag}>DEVELOPMENT PREVIEW ONLY</span>
          <span className={styles.bannerText}>
            Internal Fleet Catalogue &amp; Component Verification Suite (Phase 4). Not a public production route.
          </span>
          <div className={styles.bannerActions}>
            <Button
              variant="secondary"
              size="sm"
              onClick={toggleTheme}
              leftIcon={
                <span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>
                  {theme === 'dark' ? 'light_mode' : 'dark_mode'}
                </span>
              }
            >
              {theme === 'dark' ? 'Light Theme' : 'Dark Theme'}
            </Button>
          </div>
        </div>
      </div>

      <div className={styles.container}>
        {/* Showcase Header */}
        <header className={styles.header}>
          <div className={styles.headerBadge}>
            <Badge variant="gold">CONFIRMED FLEET INVENTORY • 8 CARS</Badge>
          </div>
          <h1 className={styles.title}>
            Fleet Catalogue <span className={styles.goldText}>Development Preview</span>
          </h1>
          <p className={styles.subtitle}>
            Explore all eight physical vehicles of Jai Hind Car Rental. Each vehicle is
            represented with confirmed specifications, 24-hour pricing, and replaceable photography architecture.
          </p>

          {/* Quick Metrics Bar */}
          <div className={styles.statsGrid}>
            <GlassPanel level={1} className={styles.statCard}>
              <span className={styles.statNumber}>8</span>
              <span className={styles.statLabel}>Unique Vehicles</span>
              <span className={styles.statSub}>5 Models • All Confirmed</span>
            </GlassPanel>

            <GlassPanel level={1} className={styles.statCard}>
              <span className={styles.statNumber}>100%</span>
              <span className={styles.statLabel}>Manual Transmission</span>
              <span className={styles.statSub}>Full Driver Engagement</span>
            </GlassPanel>

            <GlassPanel level={1} className={styles.statCard}>
              <span className={styles.statNumber}>24h</span>
              <span className={styles.statLabel}>Rental Clock</span>
              <span className={styles.statSub}>12 PM to 12 PM Next Day</span>
            </GlassPanel>

            <GlassPanel level={1} className={styles.statCard}>
              <span className={styles.statNumber}>1 / 8</span>
              <span className={styles.statLabel}>Diesel (Thar)</span>
              <span className={styles.statSub}>7 Awaiting Fuel Confirmation</span>
            </GlassPanel>
          </div>
        </header>

        {/* Dedicated Focus: Pricing Matrix Audit */}
        {focusMode === 'pricing' && (
          <section className={styles.focusSection}>
            <div className={styles.focusBanner}>
              <Badge variant="gold">PRICING ARCHITECTURE AUDIT</Badge>
              <h2 className={styles.focusTitle}>24-Hour Rental Pricing Matrix</h2>
              <p className={styles.focusDesc}>
                Official pricing for all 5 vehicle models showing standard list price, promotional offer price,
                calculated savings, and explicit 24-hour rental basis (12 PM – 12 PM).
              </p>
            </div>
            <div className={styles.pricingGrid}>
              {allVehicles.slice(0, 5).map((v) => (
                <GlassPanel key={v.model} level={2} className={styles.focusCard}>
                  <h3 className={styles.focusCardTitle}>{v.displayName}</h3>
                  <p className={styles.focusCardCategory}>{v.category}</p>
                  <VehiclePrice
                    offerPriceINR={v.offerPriceINR}
                    listPriceINR={v.listPriceINR}
                    rentalDurationHours={24}
                    size="lg"
                  />
                </GlassPanel>
              ))}
            </div>
          </section>
        )}

        {/* Dedicated Focus: Fuel Powertrain Compliance */}
        {focusMode === 'fuel' && (
          <section className={styles.focusSection}>
            <div className={styles.focusBanner}>
              <Badge variant="gold">POWERTRAIN &amp; FUEL SPECIFICATION COMPLIANCE</Badge>
              <h2 className={styles.focusTitle}>Confirmed vs Pending Fuel Architecture</h2>
              <p className={styles.focusDesc}>
                Mahindra Thar is strictly confirmed Diesel. Remaining 7 vehicles operate on Petrol/CNG,
                with exact physical vehicle allocation confirmed upon booking enquiry.
              </p>
            </div>
            <div className={styles.fuelCompareGrid}>
              <GlassPanel level={2} className={styles.focusCard}>
                <Badge variant="gold">CONFIRMED POWERTRAIN</Badge>
                <h3 className={styles.focusCardTitle}>Mahindra Thar</h3>
                <VehicleSpecifications
                  seats={4}
                  transmission="Manual"
                  fuelType="diesel"
                  fuelConfirmationStatus="confirmed"
                  year={2023}
                  exteriorColor="Black"
                  variant="detailed"
                />
              </GlassPanel>
              <GlassPanel level={2} className={styles.focusCard}>
                <Badge variant="subtle">PENDING ALLOCATION</Badge>
                <h3 className={styles.focusCardTitle}>Maruti Suzuki Baleno / Ertiga / Fronx / Swift</h3>
                <VehicleSpecifications
                  seats={5}
                  transmission="Manual"
                  fuelType={null}
                  fuelConfirmationStatus="pending"
                  year={2026}
                  exteriorColor="White"
                  variant="detailed"
                />
              </GlassPanel>
            </div>
          </section>
        )}

        {/* Filter Pills Suite */}
        <section className={styles.filterSection} aria-label="Vehicle Category Filter">
          <div className={styles.filterPills}>
            {categories.map((cat) => (
              <button
                key={cat.key}
                type="button"
                onClick={() => setSelectedCategory(cat.key)}
                className={`${styles.filterButton} ${
                  selectedCategory === cat.key ? styles.filterActive : ''
                }`}
                aria-pressed={selectedCategory === cat.key}
              >
                <span>{cat.label}</span>
                <span className={styles.pillCount}>{cat.count}</span>
              </button>
            ))}
          </div>

          <div className={styles.displayCount}>
            Showing <strong>{filteredVehicles.length}</strong> of <strong>{allVehicles.length}</strong> vehicles
          </div>
        </section>

        {/* Vehicle Grid Presentation */}
        <main className={styles.gridSection}>
          <VehicleGrid
            vehicles={filteredVehicles}
            className={hoverSim ? styles.simulatedHoverGrid : ''}
          />
        </main>

        {/* Data Architecture & Replacement Guide Callout */}
        <footer className={styles.previewFooter}>
          <GlassPanel level={1} className={styles.infoCard}>
            <h2 className={styles.infoTitle}>
              <span className="material-symbols-outlined" style={{ fontSize: '1.25rem' }}>
                verified
              </span>
              <span>Vehicle Photography Replacement Protocol</span>
            </h2>
            <p className={styles.infoDesc}>
              The visuals shown above are vector placeholders built to exact 16:10 aspect ratios.
              To integrate actual vehicle photography when supplied by the owner:
            </p>
            <ol className={styles.infoList}>
              <li>Save high-resolution photographs to <code>public/images/vehicles/&lt;vehicle-slug&gt;.webp</code>.</li>
              <li>Update the <code>primary</code> and <code>thumbnail</code> paths in <code>src/data/vehicles.ts</code>.</li>
              <li>Set <code>isPlaceholder: false</code> in the corresponding vehicle record.</li>
              <li>The component architecture will automatically display the authentic photography with zero CSS or JSX modification.</li>
            </ol>
          </GlassPanel>
        </footer>
      </div>
    </div>
  );
};

export default FleetPreview;
