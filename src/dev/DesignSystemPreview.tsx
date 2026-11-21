import React, { useState, useEffect } from 'react';
import {
  Button,
  GlassPanel,
  Input,
  Textarea,
  Select,
  Checkbox,
  Badge,
  Divider,
  Toggle,
} from '../components/ui';
import styles from './DesignSystemPreview.module.css';

export const DesignSystemPreview: React.FC = () => {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const urlTheme = params.get('theme');
      if (urlTheme === 'light' || urlTheme === 'dark') {
        return urlTheme;
      }
    }
    return 'dark';
  });
  const [btnLoading, setBtnLoading] = useState(false);
  const [checkboxVal, setCheckboxVal] = useState(true);
  const [activeModal, setActiveModal] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = (isLight: boolean) => {
    setTheme(isLight ? 'light' : 'dark');
  };

  const hubOptions = [
    { value: 'airport', label: 'Pune Airport (PNQ) Terminal Valet' },
    { value: 'warje', label: 'Warje Central Hub (Main Office)' },
    { value: 'hinjewadi', label: 'Hinjewadi Phase 1 Executive Hub' },
    { value: 'kharadi', label: 'Kharadi EON Free Zone Concierge' },
    { value: 'baner', label: 'Baner / Balewadi High Street Desk' },
  ];

  return (
    <div className={styles.container}>
      {/* Top Floating Glass Navigation Bar (Level 1 Glass) */}
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <div className={styles.brand}>
            <div className={styles.brandEmblem}>JH</div>
            <div className={styles.brandText}>
              <span className={styles.brandTitle}>Jai Hind Car Rental</span>
              <span className={styles.brandSubtitle}>Design System &amp; Component Studio</span>
            </div>
          </div>

          <div className={styles.themeControls}>
            <span className={styles.themeLabel}>
              {theme === 'dark' ? 'Obsidian & Champagne' : 'Porcelain & Pearl'}
            </span>
            <Toggle
              checked={theme === 'light'}
              onChange={toggleTheme}
              aria-label="Toggle Theme Mode"
              leftIcon={<span className="material-symbols-outlined" style={{ fontSize: '18px' }}>dark_mode</span>}
              rightIcon={<span className="material-symbols-outlined" style={{ fontSize: '18px' }}>light_mode</span>}
            />
          </div>
        </div>
      </header>

      <main className={styles.main}>
        {/* Hero Section Banner */}
        <section className={styles.heroSection}>
          <Badge variant="gold" pulsing>Phase 2 Verification</Badge>
          <h1 className={styles.heroTitle}>
            Architectural Precision <br />
            <span className={styles.heroTitleAccent}>Liquid Glass Design System</span>
          </h1>
          <p className={styles.heroDescription}>
            Engineered exclusively for Jai Hind Car Rental. Dual-theme tokens supporting
            Obsidian &amp; Champagne Glass (Dark) and Porcelain &amp; Pearl Glass (Light)
            with responsive typography, tactile controls, and WCAG 2.2 AA accessibility.
          </p>
        </section>

        {/* Section 1: Typography Scale */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionNumber}>01</span>
            <div>
              <h2 className={styles.sectionTitle}>Typography Scale &amp; Font Pairings</h2>
              <p className={styles.sectionSubtitle}>
                Playfair Display (Headings) paired with Manrope (Structured Interface &amp; Body)
              </p>
            </div>
          </div>

          <GlassPanel level={2} className={styles.panelContent}>
            <div className={styles.typeRow}>
              <span className={styles.typeMeta}>Display Large • 56px / 600</span>
              <h1 className={styles.sampleDisplayLg}>Refined Sovereign Luxury</h1>
            </div>
            <Divider variant="subtle" />
            <div className={styles.typeRow}>
              <span className={styles.typeMeta}>Display Medium • 42px / 500</span>
              <h2 className={styles.sampleDisplayMd}>Precision Self-Drive Fleet</h2>
            </div>
            <Divider variant="subtle" />
            <div className={styles.typeRow}>
              <span className={styles.typeMeta}>Headline Large • 32px / 500</span>
              <h3 className={styles.sampleHeadlineLg}>Mahindra Thar 4x4 Hard Top (2023)</h3>
            </div>
            <Divider variant="subtle" />
            <div className={styles.typeRow}>
              <span className={styles.typeMeta}>Headline Medium • 26px / 500</span>
              <h4 className={styles.sampleHeadlineMd}>Maruti Suzuki Ertiga 7-Seater Luxury</h4>
            </div>
            <Divider variant="subtle" />
            <div className={styles.typeRow}>
              <span className={styles.typeMeta}>Body Large • 17px / 400</span>
              <p className={styles.sampleBodyLg}>
                Drive your journey with comfort &amp; style. All cars feature pristine in-house detailing,
                sanitized cabins, 24-hour rental windows (12 PM to 12 PM), and zero hidden charges across Pune.
              </p>
            </div>
            <Divider variant="subtle" />
            <div className={styles.typeRow}>
              <span className={styles.typeMeta}>Tabular Numerics • Pricing Display</span>
              <p className={styles.samplePrice}>
                <span className="tabular-nums">₹3,499</span>
                <span className={styles.samplePricePeriod}> / 24-hour period</span>
                <span className={styles.samplePriceOriginal}>₹3,999</span>
              </p>
            </div>
          </GlassPanel>
        </section>

        {/* Section 2: Three Levels of Liquid Glass */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionNumber}>02</span>
            <div>
              <h2 className={styles.sectionTitle}>Three Levels of Liquid Glass</h2>
              <p className={styles.sectionSubtitle}>
                Tiered translucency, backplate blur mechanics, and specular rim reflections
              </p>
            </div>
          </div>

          <div className={styles.glassGrid}>
            {/* Level 1 Glass */}
            <GlassPanel level={1} className={styles.glassCard}>
              <Badge variant="subtle">Level 1 • Controls</Badge>
              <h3 className={styles.glassCardTitle}>Floating Glass Controls</h3>
              <p className={styles.glassCardDesc}>
                Calibrated at 68% translucency with 24px backdrop blur and specular top-edge highlight.
                Designed for persistent docks, segmented chips, and pill filters.
              </p>
              <div className={styles.glassDemoActions}>
                <Button variant="secondary" size="sm">Active Filter</Button>
                <Button variant="icon" size="sm" aria-label="Search">
                  <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>search</span>
                </Button>
              </div>
            </GlassPanel>

            {/* Level 2 Glass */}
            <GlassPanel level={2} interactive className={styles.glassCard}>
              <Badge variant="gold">Level 2 • Content (Interactive)</Badge>
              <h3 className={styles.glassCardTitle}>Frosted Content Cards</h3>
              <p className={styles.glassCardDesc}>
                Calibrated at 72% opacity with 22px blur and atmospheric border. Hovering produces an
                ergonomic 2px lift, gold specular rim glow, and depth elevation.
              </p>
              <div className={styles.glassCardMeta}>
                <span>Capacity: 7 Seats</span>
                <span>•</span>
                <span>Manual Petrol/CNG</span>
              </div>
            </GlassPanel>

            {/* Level 3 Glass */}
            <GlassPanel level={3} className={styles.glassCard}>
              <Badge variant="emerald">Level 3 • Elevated Overlays</Badge>
              <h3 className={styles.glassCardTitle}>Modal &amp; Drawer Sheets</h3>
              <p className={styles.glassCardDesc}>
                Calibrated at 88–95% opacity with 30px blur and heavy ambient drop shadow.
                Engineered for focus-retaining dialogs and mobile navigation drawers.
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setActiveModal(true)}
              >
                Inspect Modal Glass
              </Button>
            </GlassPanel>
          </div>
        </section>

        {/* Section 3: Interactive Button Suite */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionNumber}>03</span>
            <div>
              <h2 className={styles.sectionTitle}>Button Suite &amp; Interactive Affordances</h2>
              <p className={styles.sectionSubtitle}>
                Primary metallic gold, secondary frosted glass, outline linework, and icon variants
              </p>
            </div>
          </div>

          <GlassPanel level={2} className={styles.panelContent}>
            {/* Primary Buttons */}
            <div className={styles.componentGroup}>
              <h4 className={styles.groupTitle}>Primary Metallic Gold Buttons</h4>
              <div className={styles.buttonRow}>
                <Button size="lg" rightIcon={<span className="material-symbols-outlined">arrow_forward</span>}>
                  Explore Fleet (Large)
                </Button>
                <Button size="md" rightIcon={<span className="material-symbols-outlined">arrow_forward</span>}>
                  Book Now (Medium)
                </Button>
                <Button size="sm">
                  Instant Quote (Small)
                </Button>
                <Button size="md" isLoading={btnLoading} onClick={() => {
                  setBtnLoading(true);
                  setTimeout(() => setBtnLoading(false), 2000);
                }}>
                  {btnLoading ? 'Processing' : 'Click For Loading State'}
                </Button>
                <Button size="md" disabled>
                  Disabled Primary
                </Button>
              </div>
            </div>

            <Divider variant="subtle" />

            {/* Secondary & Outline Buttons */}
            <div className={styles.componentGroup}>
              <h4 className={styles.groupTitle}>Secondary Frosted &amp; Outline Linework</h4>
              <div className={styles.buttonRow}>
                <Button variant="secondary" size="md" leftIcon={<span className="material-symbols-outlined">phone</span>}>
                  Contact Concierge
                </Button>
                <Button variant="outline" size="md" leftIcon={<span className="material-symbols-outlined">tune</span>}>
                  Filter Vehicles
                </Button>
                <Button variant="text" size="md">
                  View Rental Policy &rarr;
                </Button>
                <Button variant="icon" size="md" aria-label="Favorite vehicle">
                  <span className="material-symbols-outlined">favorite</span>
                </Button>
                <Button variant="icon" size="md" aria-label="Share listing">
                  <span className="material-symbols-outlined">share</span>
                </Button>
              </div>
            </div>
          </GlassPanel>
        </section>

        {/* Section 4: Form Controls */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionNumber}>04</span>
            <div>
              <h2 className={styles.sectionTitle}>Precision Form Controls &amp; Inputs</h2>
              <p className={styles.sectionSubtitle}>
                Structured inputs, custom styled select dropdowns, textareas, and custom checkboxes
              </p>
            </div>
          </div>

          <GlassPanel level={2} className={styles.panelContent}>
            <div className={styles.formGrid}>
              <Input
                label="Full Name"
                placeholder="e.g. Ruturaj Wavhal"
                leftIcon={<span className="material-symbols-outlined">person</span>}
              />
              <Input
                label="WhatsApp Mobile Number"
                placeholder="+91 98765 43210"
                type="tel"
                leftIcon={<span className="material-symbols-outlined">call</span>}
                helperText="Booking confirmation will be sent on WhatsApp"
              />
              <Select
                label="Preferred Pickup Hub"
                options={hubOptions}
                leftIcon={<span className="material-symbols-outlined">location_on</span>}
              />
              <Input
                label="Pickup Date"
                type="date"
                defaultValue="2026-11-15"
                leftIcon={<span className="material-symbols-outlined">calendar_today</span>}
              />
              <Input
                label="Validation Error State"
                defaultValue="invalid_email@"
                error="Please provide an authentic email address"
                leftIcon={<span className="material-symbols-outlined">error</span>}
              />
              <Input
                label="Disabled Form Field"
                defaultValue="Manual Transmission Only"
                disabled
                leftIcon={<span className="material-symbols-outlined">lock</span>}
                helperText="All current fleet vehicles are manual transmission"
              />
            </div>

            <div style={{ marginTop: 'var(--space-md)' }}>
              <Textarea
                label="Special Concierge Instructions"
                placeholder="Mention flight arrival details, airport drop-off requests, or additional questions..."
                rows={3}
              />
            </div>

            <div style={{ marginTop: 'var(--space-md)' }}>
              <Checkbox
                label="I confirm I hold a valid Indian Driving License and am 21+ years of age"
                description="Original Driving License and Aadhaar must be presented physically at the time of vehicle hand-over"
                checked={checkboxVal}
                onChange={(e) => setCheckboxVal(e.target.checked)}
              />
            </div>
          </GlassPanel>
        </section>

        {/* Section 5: Badges, Status Chips & Dividers */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionNumber}>05</span>
            <div>
              <h2 className={styles.sectionTitle}>Badges, Status Chips &amp; Dividers</h2>
              <p className={styles.sectionSubtitle}>
                Visual indicators for vehicle availability, specifications, and layout separation
              </p>
            </div>
          </div>

          <GlassPanel level={2} className={styles.panelContent}>
            <div className={styles.badgeRow}>
              <Badge variant="gold" pulsing>Immediate Dispatch</Badge>
              <Badge variant="emerald">Verified Sanity Check</Badge>
              <Badge variant="subtle">7-Passenger MPV</Badge>
              <Badge variant="neutral">2026 Edition</Badge>
              <Badge variant="gold">4x4 High-Clearance</Badge>
            </div>

            <Divider variant="gold" label="Architectural Separator" />

            <div className={styles.badgeRow}>
              <span className={styles.metaLabel}>Warje Hub</span>
              <Divider variant="vertical" />
              <span className={styles.metaLabel}>Pune Airport</span>
              <Divider variant="vertical" />
              <span className={styles.metaLabel}>Hinjewadi IT Hub</span>
              <Divider variant="vertical" />
              <span className={styles.metaLabel}>24-Hour Rental Clock</span>
            </div>
          </GlassPanel>
        </section>
      </main>

      {/* Modal Dialog Demonstration (Level 3 Glass) */}
      {activeModal && (
        <div className={styles.modalBackdrop} onClick={() => setActiveModal(false)}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <GlassPanel level={3} className={styles.modalPanel}>
              <div className={styles.modalHeader}>
                <div>
                  <Badge variant="gold">Level 3 Glass Surface</Badge>
                  <h3 className={styles.modalTitle}>Elevated Modal Demonstration</h3>
                </div>
                <Button
                  variant="icon"
                  size="sm"
                  aria-label="Close dialog"
                  onClick={() => setActiveModal(false)}
                >
                  <span className="material-symbols-outlined">close</span>
                </Button>
              </div>

              <p className={styles.modalBody}>
                This modal demonstrates the third level of Liquid Glass, featuring 30px backdrop blur,
                deep ambient shadow, and an ultra-refined champagne hairline border. In later phases,
                this component will serve booking confirmation flows and concierge dialogs.
              </p>

              <div className={styles.modalActions}>
                <Button variant="secondary" onClick={() => setActiveModal(false)}>
                  Close Preview
                </Button>
                <Button variant="primary" onClick={() => setActiveModal(false)}>
                  Acknowledge
                </Button>
              </div>
            </GlassPanel>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className={styles.footer}>
        <p className={styles.footerBrand}>
          Jai Hind Car Rental • Drive Your Journey With Comfort &amp; Style
        </p>
        <p className={styles.footerCopyright}>
          Phase 2 Design System Preview • Pune, Maharashtra, India
        </p>
      </footer>
    </div>
  );
};
