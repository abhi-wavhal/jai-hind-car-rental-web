import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const search = new URLSearchParams(window.location.search);
      if (search.get('scroll') === 'footer' || window.location.hash === '#footer') {
        document.getElementById('footer')?.scrollIntoView();
      }
    }
  }, []);

  return (
    <footer id="footer" className={styles.footer} role="contentinfo">
      <div className={styles.container}>
        {/* Main 4-Column Grid */}
        <div className={styles.grid}>
          {/* Column 1: Brand & Ethos */}
          <div className={styles.brandCol}>
            <Link to="/" className={styles.brand} aria-label="Jai Hind Car Rental Home">
              <div className={styles.brandText}>
                <span className={styles.brandTitle}>Jai Hind Car Rental</span>
                <span className={styles.brandSubtitle}>Premium Self-Drive</span>
              </div>
            </Link>
            <p className={styles.tagline}>DRIVE YOUR JOURNEY WITH COMFORT &amp; STYLE</p>
            <p className={styles.brandDesc}>
              Pune&apos;s premier self-drive car rental brand. Offering impeccably maintained
              hatchbacks, executive sedans, 7-seater MPVs, and 4x4 SUVs for effortless
              city and outstation journeys.
            </p>
            <div className={styles.socialRow}>
              <a
                href="https://www.instagram.com/jai_hind_self_drive/"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
                aria-label="Follow Jai Hind Self Drive on Instagram"
              >
                <span className="material-symbols-outlined" style={{ fontSize: '18px' }} aria-hidden="true">
                  photo_camera
                </span>
                <span>@jai_hind_self_drive</span>
              </a>
            </div>
          </div>

          {/* Column 2: Concierge & Direct Contact */}
          <div className={styles.col}>
            <h4 className={styles.colTitle}>Concierge &amp; Contact</h4>
            <ul className={styles.contactList}>
              <li>
                <a href="tel:+917387614003" className={styles.contactLink}>
                  <span className="material-symbols-outlined" aria-hidden="true">call</span>
                  <span>+91 7387614003</span>
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/917387614003"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.contactLink}
                >
                  <span className="material-symbols-outlined" aria-hidden="true">chat</span>
                  <span>WhatsApp: +91 7387614003</span>
                </a>
              </li>
              <li>
                <a href="mailto:jaihindcarrentals@gmail.com" className={styles.contactLink}>
                  <span className="material-symbols-outlined" aria-hidden="true">mail</span>
                  <span>jaihindcarrentals@gmail.com</span>
                </a>
              </li>
              <li className={styles.contactStatic}>
                <span className="material-symbols-outlined" aria-hidden="true">location_on</span>
                <span>Pune, Maharashtra, India</span>
              </li>
            </ul>
          </div>

          {/* Column 3: Service Areas in Pune */}
          <div className={styles.col}>
            <h4 className={styles.colTitle}>Pune Service Areas</h4>
            <p className={styles.hubsIntro}>
              Convenient pickup &amp; delivery coverage across key Pune service areas:
            </p>
            <ul className={styles.hubGrid}>
              <li>• Warje (Central Area)</li>
              <li>• Hinjewadi IT Park</li>
              <li>• Karvenagar</li>
              <li>• Katraj</li>
              <li>• Wagholi</li>
              <li>• Kharadi EON Zone</li>
            </ul>
            <div className={styles.badgeBox}>
              <span className={styles.clockIcon} aria-hidden="true">schedule</span>
              <span>24-Hour Rental Clock: 12 PM to 12 PM</span>
            </div>
          </div>

          {/* Column 4: Quick Navigation & Legal */}
          <div className={styles.col}>
            <h4 className={styles.colTitle}>Navigation &amp; Legal</h4>
            <ul className={styles.navList}>
              <li>
                <Link to="/" className={styles.navLink}>Home</Link>
              </li>
              <li>
                <Link to="/explore-cars" className={styles.navLink}>Explore Cars</Link>
              </li>
              <li>
                <Link to="/how-it-works" className={styles.navLink}>How It Works</Link>
              </li>
              <li>
                <Link to="/about" className={styles.navLink}>About Us</Link>
              </li>
              <li>
                <Link to="/faqs" className={styles.navLink}>FAQs</Link>
              </li>
              <li>
                <Link to="/contact" className={styles.navLink}>Contact Concierge</Link>
              </li>
              <li>
                <Link to="/privacy-policy" className={styles.navLink}>Privacy Policy</Link>
              </li>
              <li>
                <Link to="/terms-and-conditions" className={styles.navLink}>Terms &amp; Conditions</Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Legal */}
        <div className={styles.bottomBar}>
          <p className={styles.copyright}>
            © {currentYear} Jai Hind Car Rental. All rights reserved. Self-drive car rental in Pune.
          </p>
          <div className={styles.legalLinks}>
            <Link to="/privacy-policy" className={styles.legalLink}>Privacy Policy</Link>
            <span className={styles.legalDivider}>•</span>
            <Link to="/terms-and-conditions" className={styles.legalLink}>Terms &amp; Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
