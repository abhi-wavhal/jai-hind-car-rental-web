import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { getAllVehicles } from '../utils/vehicleQueries';
import { Vehicle } from '../types/vehicle';
import { VehicleCard } from '../components/vehicle/VehicleCard/VehicleCard';
import { Badge } from '../components/ui/Badge/Badge';
import { Button } from '../components/ui/Button/Button';
import { GlassPanel } from '../components/ui/GlassPanel/GlassPanel';
import styles from './ExploreCarsPage.module.css';

type CategoryFilter = 'all' | 'mpv' | 'hatchback' | 'suv';
type SeatingFilter = 'all' | '4' | '5' | '7';
type SortOption = 'default' | 'price-asc' | 'price-desc';

interface CategoryOption {
  key: CategoryFilter;
  label: string;
  count: number;
}

export const ExploreCarsPage: React.FC = () => {
  const allVehicles = useMemo<Vehicle[]>(() => getAllVehicles(), []);

  // Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('all');
  const [selectedSeating, setSelectedSeating] = useState<SeatingFilter>('all');
  const [sortBy, setSortBy] = useState<SortOption>('default');

  // Category counts and definitions (Strictly owner confirmed: Hatchbacks, MPVs, SUVs — NO Sedans)
  const categoryOptions: CategoryOption[] = useMemo(() => [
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
      label: 'SUVs',
      count: allVehicles.filter(
        (v) => v.category === 'Compact Urban SUV' || v.category === 'Rugged SUV'
      ).length,
    },
  ], [allVehicles]);

  // Filter and sort computation
  const filteredVehicles = useMemo(() => {
    return allVehicles
      .filter((vehicle) => {
        // 1. Category Filter
        if (selectedCategory === 'mpv' && vehicle.category !== 'Premium MPV') return false;
        if (
          selectedCategory === 'hatchback' &&
          vehicle.category !== 'Premium Hatchback' &&
          vehicle.category !== 'Compact Hatchback'
        ) {
          return false;
        }
        if (
          selectedCategory === 'suv' &&
          vehicle.category !== 'Compact Urban SUV' &&
          vehicle.category !== 'Rugged SUV'
        ) {
          return false;
        }

        // 2. Seating Capacity Filter
        if (selectedSeating !== 'all' && vehicle.seats !== Number(selectedSeating)) {
          return false;
        }

        // 3. Search Query Filter
        if (searchQuery.trim() !== '') {
          const q = searchQuery.toLowerCase().trim();
          const matchTarget = [
            vehicle.displayName,
            vehicle.model,
            vehicle.make,
            vehicle.category,
            vehicle.exteriorColor,
            vehicle.confirmedLabel,
            vehicle.fuelType || '',
          ]
            .join(' ')
            .toLowerCase();

          if (!matchTarget.includes(q)) return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') {
          return a.offerPriceINR - b.offerPriceINR;
        }
        if (sortBy === 'price-desc') {
          return b.offerPriceINR - a.offerPriceINR;
        }
        return a.displayOrder - b.displayOrder;
      });
  }, [allVehicles, selectedCategory, selectedSeating, searchQuery, sortBy]);

  const isFiltered =
    searchQuery.trim() !== '' ||
    selectedCategory !== 'all' ||
    selectedSeating !== 'all' ||
    sortBy !== 'default';

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedSeating('all');
    setSortBy('default');
  };

  return (
    <div className={styles.pageRoot}>
      <div className={styles.container}>
        {/* ====================================================================
            1. Showroom Editorial Header
            ==================================================================== */}
        <section className={styles.headerSection} aria-label="Explore Cars Introduction">
          <div className={styles.ambientGlow} aria-hidden="true" />
          <div className={styles.headerContent}>
            {/* Breadcrumb Navigation */}
            <nav aria-label="Breadcrumbs" className={styles.breadcrumbs}>
              <Link to="/" className={styles.breadcrumbLink}>
                <span className="material-symbols-outlined" style={{ fontSize: '1rem' }} aria-hidden="true">
                  home
                </span>
                <span>Home</span>
              </Link>
              <span className={styles.breadcrumbSeparator} aria-hidden="true">/</span>
              <span className={styles.breadcrumbCurrent} aria-current="page">Explore Cars</span>
            </nav>

            {/* Editorial Title Block */}
            <div className={styles.headerRow}>
              <div className={styles.titleArea}>
                <div className={styles.badgeRow}>
                  <Badge variant="gold">PUNE SELF-DRIVE FLEET</Badge>
                </div>
                <h1 className={styles.pageTitle}>
                  Discover Your <span className={styles.italicGold}>Perfect Drive</span>
                </h1>
                <p className={styles.pageSubtitle}>
                  Choose from our immaculate 8-vehicle fleet in Pune. Transparent 24-hour pricing
                  from 12 PM noon to 12 PM next day, top-trim manual variants, zero hidden surcharges,
                  and direct WhatsApp concierge reservation.
                </p>
              </div>

              <div className={styles.headerTagline}>
                <span className={styles.taglineSub}>Jai Hind Car Rental</span>
                <span className={styles.taglineMotto}>Drive Your Journey With Comfort &amp; Style</span>
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            2. Liquid Glass Filter Suite
            ==================================================================== */}
        <section className={styles.filterSuite} aria-label="Fleet Filters & Controls">
          {/* Primary Row: Search & Category Pills */}
          <div className={styles.primaryFilterRow}>
            {/* Live Search Input */}
            <div className={styles.searchWrapper}>
              <span className={`material-symbols-outlined ${styles.searchIcon}`} aria-hidden="true">
                search
              </span>
              <input
                id="carSearchInput"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by brand, model, color..."
                className={styles.searchInput}
                aria-label="Search vehicles by brand, model, or color"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className={styles.clearSearchBtn}
                  aria-label="Clear search query"
                >
                  <span className="material-symbols-outlined" style={{ fontSize: '1.125rem' }}>
                    close
                  </span>
                </button>
              )}
            </div>

            {/* Category Filter Pills (No Sedans!) */}
            <div
              className={styles.categoryPills}
              role="group"
              aria-label="Filter by vehicle category"
              id="categoryFilterContainer"
            >
              {categoryOptions.map((cat) => {
                const isActive = selectedCategory === cat.key;
                return (
                  <button
                    key={cat.key}
                    type="button"
                    className={`${styles.categoryBtn} ${isActive ? styles.categoryBtnActive : ''}`}
                    onClick={() => setSelectedCategory(cat.key)}
                    aria-pressed={isActive}
                    data-category={cat.key}
                  >
                    {cat.label} ({cat.count})
                  </button>
                );
              })}
            </div>
          </div>

          {/* Secondary Row: Precision Dropdowns & Results Counter */}
          <div className={styles.secondaryFilterRow}>
            <div className={styles.dropdownCluster}>
              {/* Capacity Filter */}
              <div className={styles.selectWrapper}>
                <select
                  id="filterSeating"
                  value={selectedSeating}
                  onChange={(e) => setSelectedSeating(e.target.value as SeatingFilter)}
                  className={styles.selectInput}
                  aria-label="Filter by seating capacity"
                >
                  <option value="all">Capacity: All</option>
                  <option value="4">4 Seats (Thar)</option>
                  <option value="5">5 Seats (Baleno, Fronx, Swift)</option>
                  <option value="7">7 Seats (Ertiga)</option>
                </select>
                <span className={`material-symbols-outlined ${styles.selectChevron}`} aria-hidden="true">
                  expand_more
                </span>
              </div>

              {/* Price Sort Filter */}
              <div className={styles.selectWrapper}>
                <select
                  id="filterSortBy"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className={styles.selectInput}
                  aria-label="Sort vehicles by price"
                >
                  <option value="default">Sort: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
                <span className={`material-symbols-outlined ${styles.selectChevron}`} aria-hidden="true">
                  expand_more
                </span>
              </div>

              {/* Reset Filters CTA */}
              {isFiltered && (
                <button
                  id="resetFiltersBtn"
                  type="button"
                  onClick={handleResetFilters}
                  className={styles.resetBtn}
                  aria-label="Reset all search and category filters"
                >
                  <span className="material-symbols-outlined" style={{ fontSize: '1rem' }} aria-hidden="true">
                    restart_alt
                  </span>
                  <span>Clear Filters</span>
                </button>
              )}
            </div>

            {/* Results Counter */}
            <div className={styles.countIndicator}>
              <span>Showing:</span>
              <span className={styles.countBadge} id="vehicleCountBadge">
                {filteredVehicles.length} of {allVehicles.length} Vehicles
              </span>
            </div>
          </div>
        </section>

        {/* ====================================================================
            3. Vehicle Grid Section
            ==================================================================== */}
        <section className={styles.fleetSection} aria-label="Available Vehicles">
          <h2 className={styles.srOnly}>Available Rental Fleet</h2>
          {filteredVehicles.length > 0 ? (
            <div className={styles.grid} id="fleetGrid" role="feed" aria-label="Available vehicle catalogue">
              {filteredVehicles.map((vehicle, index) => (
                <VehicleCard
                  key={vehicle.id}
                  vehicle={vehicle}
                  priority={index < 3}
                />
              ))}
            </div>
          ) : (
            /* Empty State View */
            <div className={styles.emptyState} role="status">
              <div className={styles.emptyIconCircle}>
                <span className="material-symbols-outlined" style={{ fontSize: '2.5rem' }}>
                  no_crash
                </span>
              </div>
              <h2 className={styles.emptyTitle}>No Matching Vehicles Found</h2>
              <p className={styles.emptyDescription}>
                We couldn&apos;t find any rental vehicles matching your current search or filter
                selection. Try adjusting your terms or resetting all filters.
              </p>
              <Button
                variant="primary"
                size="md"
                onClick={handleResetFilters}
                leftIcon={<span className="material-symbols-outlined" style={{ fontSize: '1.125rem' }}>restart_alt</span>}
              >
                Reset All Filters
              </Button>
            </div>
          )}
        </section>

        {/* ====================================================================
            4. Rental Policy Callout Banner
            ==================================================================== */}
        <section className={styles.policySection} aria-label="Jai Hind Rental Standards">
          <GlassPanel level={1} className={styles.policyCard}>
            <div className={styles.policyHeader}>
              <h2 className={styles.policyTitle}>The Jai Hind Rental Standard</h2>
              <p className={styles.policySubtitle}>
                Uncompromising self-drive reliability across Pune and Maharashtra
              </p>
            </div>

            <div className={styles.policyGrid}>
              <div className={styles.policyItem}>
                <span className={`material-symbols-outlined ${styles.policyIcon}`}>schedule</span>
                <h3 className={styles.policyItemTitle}>24-Hour Rental Clock</h3>
                <p className={styles.policyItemDesc}>
                  Strict 12:00 PM noon to 12:00 PM noon next day billing. No unexpected hourly penalties.
                </p>
              </div>

              <div className={styles.policyItem}>
                <span className={`material-symbols-outlined ${styles.policyIcon}`}>verified_user</span>
                <h3 className={styles.policyItemTitle}>Instant Deposit Refund</h3>
                <p className={styles.policyItemDesc}>
                  Transparent security deposits processed back to your original payment method upon vehicle return.
                </p>
              </div>

              <div className={styles.policyItem}>
                <span className={`material-symbols-outlined ${styles.policyIcon}`}>pin_drop</span>
                <h3 className={styles.policyItemTitle}>6 Pune Service Hubs</h3>
                <p className={styles.policyItemDesc}>
                  Convenient pickup points and rapid doorstep delivery across all key Pune locations.
                </p>
              </div>

              <div className={styles.policyItem}>
                <span className={`material-symbols-outlined ${styles.policyIcon}`}>build</span>
                <h3 className={styles.policyItemTitle}>Top-Trim Manual Fleet</h3>
                <p className={styles.policyItemDesc}>
                  Every rental car is an owner-maintained, top-model manual variant for ultimate driving control.
                </p>
              </div>
            </div>
          </GlassPanel>
        </section>
      </div>
    </div>
  );
};
