import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { GlassPanel } from '../components/ui/GlassPanel/GlassPanel';
import { Badge } from '../components/ui/Badge/Badge';
import { Button } from '../components/ui/Button/Button';
import styles from './LegalPage.module.css';

export const TermsPage: React.FC = () => {
  useEffect(() => {
    document.title = 'Terms & Conditions — Jai Hind Car Rental Pune';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className={styles.pageContainer} data-testid="terms-page">
      <header className={styles.headerBlock}>
        <Badge variant="gold">RENTAL POLICIES &amp; TERMS</Badge>
        <h1 className={styles.title}>Terms &amp; Conditions</h1>
        <p className={styles.subtitle}>
          Standard rental guidelines governing self-drive vehicle hire from Jai Hind Car Rental in Pune.
        </p>
      </header>

      {/* Staging & Direct Confirmation Notice */}
      <div className={styles.stagingNotice}>
        <span className={`material-symbols-outlined ${styles.noticeIcon}`} aria-hidden="true">
          info
        </span>
        <p className={styles.noticeText}>
          <strong>Operational Staging Notice:</strong> Complete binding rental conditions, exact security
          deposit amounts, fuel handover policies, and delivery scheduling must be confirmed directly with
          Jai Hind Car Rental prior to vehicle departure. Rates and terms displayed on this website represent
          standard operational baselines.
        </p>
      </div>

      <GlassPanel level={2} className={styles.articleCard}>
        {/* Section 1 */}
        <article className={styles.section}>
          <h2 className={styles.sectionTitle}>1. The 24-Hour Rental Clock (12 PM to 12 PM)</h2>
          <p className={styles.sectionBody}>
            All daily rental pricing is based on a fixed 24-hour cycle commencing at <strong>12:00 PM noon
            on the date of pickup</strong> and concluding at <strong>12:00 PM noon on the following date</strong>.
          </p>
          <ul className={styles.list}>
            <li>Each 24-hour block is billed at the agreed rental rate for that vehicle.</li>
            <li>Extensions beyond the agreed return time must be requested and approved in advance with our concierge team.</li>
            <li>Late returns without prior authorization are subject to additional period charges.</li>
          </ul>
        </article>

        {/* Section 2 */}
        <article className={styles.section}>
          <h2 className={styles.sectionTitle}>2. Driver Eligibility &amp; Verification Requirements</h2>
          <p className={styles.sectionBody}>
            To operate a Jai Hind Car Rental vehicle, the primary driver must fulfill the following criteria
            at the time of in-person handover:
          </p>
          <ul className={styles.list}>
            <li>Possess a valid, original government-issued Driving License for Light Motor Vehicles (LMV).</li>
            <li>Present valid proof of identity (original Aadhaar Card or Passport).</li>
            <li>Meet the minimum driving eligibility age as required by Maharashtra transport authorities.</li>
            <li>Subletting, assigning, or allowing unauthorized third parties to drive the vehicle is strictly prohibited.</li>
          </ul>
        </article>

        {/* Section 3 */}
        <article className={styles.section}>
          <h2 className={styles.sectionTitle}>3. Top-Model Manual Fleet Specifications</h2>
          <p className={styles.sectionBody}>
            All eight confirmed rental vehicles in our fleet (Ertiga 7-seaters, Baleno hatchbacks, Fronx urban SUVs,
            Thar 4x4, and Swift) are top-model manual transmission variants.
          </p>
          <ul className={styles.list}>
            <li>The Mahindra Thar (2023) is confirmed as a Diesel powertrain.</li>
            <li>For all other vehicles, fuel configuration is confirmed during your WhatsApp booking enquiry.</li>
            <li>Vehicles must be refueled with the appropriate fuel grade specified at handover.</li>
          </ul>
        </article>

        {/* Section 4 */}
        <article className={styles.section}>
          <h2 className={styles.sectionTitle}>4. Security Deposit &amp; Vehicle Return</h2>
          <p className={styles.sectionBody}>
            A refundable security deposit is required prior to vehicle handover.
          </p>
          <ul className={styles.list}>
            <li>The deposit is refunded promptly following inspection upon vehicle return.</li>
            <li>Any visible vehicle body damage, interior soiling, or unauthorized traffic penalties incurred during the rental tenure will be reconciled against the deposit.</li>
          </ul>
        </article>

        {/* Section 5 */}
        <article className={styles.section}>
          <h2 className={styles.sectionTitle}>5. Pune Delivery &amp; Pickup Coverage</h2>
          <p className={styles.sectionBody}>
            Vehicle handoffs are coordinated across our confirmed Pune service areas: Warje, Hinjewadi IT Park,
            Karvenagar, Katraj, Wagholi, and Kharadi EON Zone. Doorstep delivery options and scheduling must be
            confirmed directly with our concierge during enquiry.
          </p>
        </article>

        {/* Section 6 */}
        <article className={styles.section}>
          <h2 className={styles.sectionTitle}>6. Responsible Vehicle Usage</h2>
          <p className={styles.sectionBody}>
            Rented vehicles must be operated in accordance with the Motor Vehicles Act, 1988, and all applicable
            Maharashtra state road laws. Speed limits, seatbelt regulations, and zero-tolerance alcohol/substance
            policies apply unconditionally.
          </p>
        </article>

        <div className={styles.metaBar}>
          <span>Last Updated: November 2026 • Pune, Maharashtra</span>
          <Link to="/contact">
            <Button variant="secondary" size="sm">
              Contact Concierge →
            </Button>
          </Link>
        </div>
      </GlassPanel>
    </div>
  );
};
