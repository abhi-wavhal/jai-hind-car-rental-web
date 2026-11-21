import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { GlassPanel } from '../components/ui/GlassPanel/GlassPanel';
import { Badge } from '../components/ui/Badge/Badge';
import { Button } from '../components/ui/Button/Button';
import { WhatsAppIcon } from '../components/ui/icons/WhatsAppIcon';
import styles from './AboutPage.module.css';

export const AboutPage: React.FC = () => {
  useEffect(() => {
    document.title = 'About Us — Jai Hind Car Rental Pune';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className={styles.pageContainer} data-testid="about-page">
      {/* Header Block */}
      <header className={styles.headerBlock}>
        <Badge variant="gold">ABOUT OUR SERVICE</Badge>
        <h1 className={styles.title}>Jai Hind Car Rental</h1>
        <p className={styles.subtitle}>
          DRIVE YOUR JOURNEY WITH COMFORT &amp; STYLE • Premium self-drive car rental across Pune,
          Maharashtra.
        </p>
      </header>

      {/* Core Narrative Grid */}
      <section className={styles.narrativeGrid} aria-label="Our Fleet and Pune Service">
        <GlassPanel level={2} className={styles.narrativeCard}>
          <div className={styles.cardIconCircle}>
            <span className="material-symbols-outlined" style={{ fontSize: '1.75rem' }}>
              directions_car
            </span>
          </div>
          <h2 className={styles.cardTitle}>Our Confirmed 8-Car Fleet</h2>
          <p className={styles.cardText}>
            Jai Hind Car Rental operates an exclusive fleet of eight confirmed top-model manual vehicles
            in Pune. Whether you require a versatile 7-seater Maruti Suzuki Ertiga for family travel,
            a commanding 4-seater Mahindra Thar (Diesel) for outstation touring, or an agile 5-seater
            Baleno, Fronx, or Swift for urban transit, every vehicle in our showroom is maintained,
            detailed, and sanitized in-house.
          </p>
        </GlassPanel>

        <GlassPanel level={2} className={styles.narrativeCard}>
          <div className={styles.cardIconCircle}>
            <span className="material-symbols-outlined" style={{ fontSize: '1.75rem' }}>
              map
            </span>
          </div>
          <h2 className={styles.cardTitle}>Strategic Pune Service Coverage</h2>
          <p className={styles.cardText}>
            We serve residents, business travelers, and visitors across key Pune service areas including
            Warje, Hinjewadi, Karvenagar, Katraj, Wagholi, and Kharadi. We offer convenient service hub
            handoffs as well as doorstep delivery options arranged directly through our concierge.
          </p>
        </GlassPanel>
      </section>

      {/* Operational Principles */}
      <section className={styles.pillarsGrid} aria-label="Operational Principles">
        <GlassPanel level={1} className={styles.pillarCard}>
          <h3 className={styles.pillarTitle}>24-Hour Rental Clock</h3>
          <p className={styles.pillarDesc}>
            All rentals follow our strict 12:00 PM noon to 12:00 PM next day rental schedule, giving
            customers clear, predictable 24-hour rate calculations without confusing hourly tiering.
          </p>
        </GlassPanel>

        <GlassPanel level={1} className={styles.pillarCard}>
          <h3 className={styles.pillarTitle}>Top-Model Manual Fleet</h3>
          <p className={styles.pillarDesc}>
            Every car in our fleet is a top-model manual transmission specification. We prioritize driver
            engagement, mechanical reliability, and pristine cabin condition.
          </p>
        </GlassPanel>

        <GlassPanel level={1} className={styles.pillarCard}>
          <h3 className={styles.pillarTitle}>Direct Concierge Support</h3>
          <p className={styles.pillarDesc}>
            Enquiries connect directly to our Pune operations team on WhatsApp (+91 7387614003) for
            transparent availability verification, document check, and handover coordination.
          </p>
        </GlassPanel>
      </section>

      {/* Service Areas Highlight */}
      <GlassPanel level={2} className={styles.hubsHighlight}>
        <h3 className={styles.hubsTitle}>Confirmed Pune Service Hubs</h3>
        <div className={styles.hubsList}>
          <div className={styles.hubChip}>
            <span className={styles.hubDot} />
            <span>Warje (Central Area)</span>
          </div>
          <div className={styles.hubChip}>
            <span className={styles.hubDot} />
            <span>Hinjewadi IT Park</span>
          </div>
          <div className={styles.hubChip}>
            <span className={styles.hubDot} />
            <span>Karvenagar</span>
          </div>
          <div className={styles.hubChip}>
            <span className={styles.hubDot} />
            <span>Katraj</span>
          </div>
          <div className={styles.hubChip}>
            <span className={styles.hubDot} />
            <span>Wagholi</span>
          </div>
          <div className={styles.hubChip}>
            <span className={styles.hubDot} />
            <span>Kharadi EON Zone</span>
          </div>
        </div>
      </GlassPanel>

      {/* Bottom Actions */}
      <div className={styles.bottomCTA}>
        <div style={{ display: 'flex', gap: 'var(--space-md)', flexWrap: 'wrap', justifyContent: 'center' }}>
          <Link to="/explore-cars">
            <Button variant="primary" size="lg">
              Explore Our Fleet (8 Cars)
            </Button>
          </Link>
          <a
            href="https://wa.me/917387614003"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="secondary" size="lg" leftIcon={<WhatsAppIcon size={18} />}>
              Connect on WhatsApp
            </Button>
          </a>
          <a
            href="https://www.instagram.com/jai_hind_self_drive/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="outline" size="lg">
              Instagram @jai_hind_self_drive
            </Button>
          </a>
        </div>
      </div>
    </div>
  );
};
