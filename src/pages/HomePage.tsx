import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { getAllVehicles } from '../utils/vehicleQueries';
import { VehicleCard } from '../components/vehicle/VehicleCard/VehicleCard';
import { Badge } from '../components/ui/Badge/Badge';
import { Button } from '../components/ui/Button/Button';
import { GlassPanel } from '../components/ui/GlassPanel/GlassPanel';
import { WhatsAppIcon } from '../components/ui/icons/WhatsAppIcon';
import styles from './HomePage.module.css';

export const HomePage: React.FC = () => {
  const allVehicles = useMemo(() => getAllVehicles(), []);

  // Curate 4 featured vehicles: White Ertiga (7-seater), Black Thar (Diesel 4x4), White Fronx (SUV), Black Baleno (Hatchback)
  const featuredVehicles = useMemo(() => {
    return [
      allVehicles.find((v) => v.id === 'jh-ertiga-white-2026') || allVehicles[0],
      allVehicles.find((v) => v.id === 'jh-thar-black-2023') || allVehicles[6],
      allVehicles.find((v) => v.id === 'jh-fronx-white-2026') || allVehicles[4],
      allVehicles.find((v) => v.id === 'jh-baleno-black-2026') || allVehicles[2],
    ].filter(Boolean);
  }, [allVehicles]);

  return (
    <div className={styles.homeRoot} data-testid="home-page">
      {/* 1. Hero Showcase */}
      <section className={styles.heroSection}>
        <div className={styles.heroBadge}>
          <Badge variant="gold">
            PUNE&apos;S PREMIER SELF-DRIVE FLEET
          </Badge>
        </div>

        <h1 className={styles.heroHeading}>
          Drive Your Journey with{' '}
          <span className={styles.heroHeadingGradient}>Comfort &amp; Style</span>
        </h1>

        <p className={styles.heroSubtitle}>
          Experience pure self-drive luxury across Pune and Maharashtra. Immaculate
          hatchbacks, compact urban SUVs, 7-seater MPVs, and rugged 4x4s tailored for your
          business trips, weekend getaways, and family vacations.
        </p>

        <div className={styles.ctaCluster}>
          <Link to="/explore-cars" className={styles.ctaLink}>
            <Button variant="primary" size="lg">
              Explore Our Fleet
            </Button>
          </Link>
          <a
            href="https://wa.me/917387614003"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.ctaLink}
          >
            <Button variant="secondary" size="lg" leftIcon={<WhatsAppIcon size={18} />}>
              WhatsApp Concierge
            </Button>
          </a>
        </div>

        {/* Feature Cards Grid */}
        <div className={styles.featuresGrid}>
          <GlassPanel level={2} className={styles.featureCard}>
            <div className={styles.featureIcon}>
              <span className="material-symbols-outlined">schedule</span>
            </div>
            <h3 className={styles.featureTitle}>24-Hour Rental Clock</h3>
            <p className={styles.featureDesc}>
              Clear and transparent 24-hour rental billing from 12 PM noon to 12 PM next day.
              Never get surprised by ambiguous hourly surcharges.
            </p>
          </GlassPanel>

          <GlassPanel level={2} className={styles.featureCard}>
            <div className={styles.featureIcon}>
              <span className="material-symbols-outlined">verified_user</span>
            </div>
            <h3 className={styles.featureTitle}>Transparent Security Deposit</h3>
            <p className={styles.featureDesc}>
              Simple and upfront terms with zero hidden fees. Rapid verification and
              same-day security deposit refunds upon vehicle return.
            </p>
          </GlassPanel>

          <GlassPanel level={2} className={styles.featureCard}>
            <div className={styles.featureIcon}>
              <span className="material-symbols-outlined">key</span>
            </div>
            <h3 className={styles.featureTitle}>Pristine Fleet Quality</h3>
            <p className={styles.featureDesc}>
              Every vehicle undergoes a comprehensive 40-point safety and sanitization
              inspection before every handoff in Pune.
            </p>
          </GlassPanel>
        </div>
      </section>

      {/* 2. Featured Fleet Showcase */}
      <section className={styles.featuredSection} aria-label="Featured Rental Fleet">
        <div className={styles.sectionHeader}>
          <div>
            <h2 className={styles.sectionTitle}>Featured Rental Fleet</h2>
            <p className={styles.sectionSubtitle}>
              Select top-model manual vehicles available for immediate self-drive rental in Pune
            </p>
          </div>
          <Link to="/explore-cars">
            <Button variant="secondary" size="md">
              View All 8 Cars
            </Button>
          </Link>
        </div>

        <div className={styles.fleetGrid}>
          {featuredVehicles.map((vehicle) => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} />
          ))}
        </div>

        <div className={styles.viewAllRow}>
          <Link to="/explore-cars">
            <Button variant="primary" size="lg">
              <span className={styles.desktopOnlyText}>Explore Complete Showroom (All 8 Cars) →</span>
              <span className={styles.mobileOnlyText}>Explore Complete Showroom →</span>
            </Button>
          </Link>
        </div>
      </section>

      {/* 3. Rental Process Summary */}
      <section className={styles.processSection} aria-label="How Self-Drive Works">
        <div className={styles.sectionHeader}>
          <div>
            <h2 className={styles.sectionTitle}>How Self-Drive Works</h2>
            <p className={styles.sectionSubtitle}>
              Three simple steps from vehicle selection to driving your journey
            </p>
          </div>
          <Link to="/how-it-works">
            <Button variant="text" size="md">
              Complete Rental Guide →
            </Button>
          </Link>
        </div>

        <div className={styles.processGrid}>
          <GlassPanel level={2} className={styles.stepCard}>
            <span className={styles.stepNumber}>01</span>
            <h3 className={styles.stepTitle}>Choose Your Car</h3>
            <p className={styles.stepDesc}>
              Browse our 8 confirmed top-model manual cars. Check transparent 24-hr rates and seating options.
            </p>
          </GlassPanel>

          <GlassPanel level={2} className={styles.stepCard}>
            <span className={styles.stepNumber}>02</span>
            <h3 className={styles.stepTitle}>Enquire on WhatsApp</h3>
            <p className={styles.stepDesc}>
              Click our direct WhatsApp concierge to confirm availability, pickup hub, and date reservation.
            </p>
          </GlassPanel>

          <GlassPanel level={2} className={styles.stepCard}>
            <span className={styles.stepNumber}>03</span>
            <h3 className={styles.stepTitle}>Pickup &amp; Drive</h3>
            <p className={styles.stepDesc}>
              Complete pickup from our Pune service hubs (12 PM to 12 PM clock) and enjoy your self-drive trip.
            </p>
          </GlassPanel>
        </div>
      </section>

      {/* 4. Strategic Pune Hubs Showcase */}
      <section className={styles.hubsSection} aria-label="Pune Service Hubs">
        <GlassPanel level={1} className={styles.hubsCard}>
          <div className={styles.hubsHeader}>
            <div>
              <h2 className={styles.hubsTitle}>Strategic Pune Service Areas</h2>
              <p className={styles.hubsSubtitle}>
                Convenient pickup and doorstep delivery access points throughout Pune
              </p>
            </div>
            <Badge variant="subtle">
              6 SERVICE AREAS
            </Badge>
          </div>

          <div className={styles.hubsPills}>
            <div className={styles.hubPill}>
              <span className={styles.hubDot} />
              <span>Warje (Central Area)</span>
            </div>
            <div className={styles.hubPill}>
              <span className={styles.hubDot} />
              <span>Hinjewadi IT Park</span>
            </div>
            <div className={styles.hubPill}>
              <span className={styles.hubDot} />
              <span>Karvenagar</span>
            </div>
            <div className={styles.hubPill}>
              <span className={styles.hubDot} />
              <span>Katraj</span>
            </div>
            <div className={styles.hubPill}>
              <span className={styles.hubDot} />
              <span>Wagholi</span>
            </div>
            <div className={styles.hubPill}>
              <span className={styles.hubDot} />
              <span>Kharadi EON Zone</span>
            </div>
          </div>
        </GlassPanel>
      </section>

      {/* 5. FAQs Preview */}
      <section className={styles.faqPreviewSection} aria-label="Frequently Asked Questions Preview">
        <div className={styles.sectionHeader}>
          <div>
            <h2 className={styles.sectionTitle}>Frequently Asked Questions</h2>
            <p className={styles.sectionSubtitle}>
              Essential facts about our self-drive car rental policies
            </p>
          </div>
          <Link to="/faqs">
            <Button variant="secondary" size="md">
              View All FAQs
            </Button>
          </Link>
        </div>

        <div className={styles.faqGrid}>
          <GlassPanel level={2} className={styles.faqCard}>
            <h4 className={styles.faqQuestion}>How is the 24-hour rental period calculated?</h4>
            <p className={styles.faqAnswer}>
              Our rental day runs on a strict 12:00 PM noon to 12:00 PM next day clock. This provides
              predictable 24-hour billing without hourly surprises.
            </p>
          </GlassPanel>

          <GlassPanel level={2} className={styles.faqCard}>
            <h4 className={styles.faqQuestion}>Are all vehicles manual transmission?</h4>
            <p className={styles.faqAnswer}>
              Yes, all 8 confirmed vehicles in our Pune fleet are top-model manual transmission
              cars, meticulously maintained for driving comfort.
            </p>
          </GlassPanel>

          <GlassPanel level={2} className={styles.faqCard}>
            <h4 className={styles.faqQuestion}>How do I check car availability?</h4>
            <p className={styles.faqAnswer}>
              Simply click the &ldquo;Enquire on WhatsApp&rdquo; button on any car. It pre-fills the car
              name and connects you directly with our Pune team.
            </p>
          </GlassPanel>
        </div>
      </section>

      {/* 6. Concierge CTA Banner */}
      <section className={styles.ctaBannerSection} aria-label="Connect With Concierge">
        <GlassPanel level={2} className={styles.ctaBannerCard}>
          <Badge variant="gold">DIRECT CONCIERGE</Badge>
          <h2 className={styles.ctaBannerTitle}>Ready to Experience Self-Drive in Pune?</h2>
          <p className={styles.ctaBannerSubtitle}>
            Connect with our team on WhatsApp for immediate availability verification, custom itineraries,
            and doorstep delivery across Pune.
          </p>
          <div className={styles.ctaBannerActions}>
            <a
              href="https://wa.me/917387614003"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="primary" size="lg" leftIcon={<WhatsAppIcon size={20} />}>
                <span className={styles.desktopOnlyText}>Chat on WhatsApp (+91 7387614003)</span>
                <span className={styles.mobileOnlyText}>Chat on WhatsApp</span>
              </Button>
            </a>
            <Link to="/explore-cars">
              <Button variant="secondary" size="lg">
                Browse Complete Fleet
              </Button>
            </Link>
          </div>
        </GlassPanel>
      </section>
    </div>
  );
};
