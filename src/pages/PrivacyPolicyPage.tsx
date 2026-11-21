import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { GlassPanel } from '../components/ui/GlassPanel/GlassPanel';
import { Badge } from '../components/ui/Badge/Badge';
import { Button } from '../components/ui/Button/Button';
import styles from './LegalPage.module.css';

export const PrivacyPolicyPage: React.FC = () => {
  useEffect(() => {
    document.title = 'Privacy Policy — Jai Hind Car Rental Pune';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className={styles.pageContainer} data-testid="privacy-policy-page">
      <header className={styles.headerBlock}>
        <Badge variant="gold">DATA DISCLOSURE &amp; TRANSPARENCY</Badge>
        <h1 className={styles.title}>Privacy Policy</h1>
        <p className={styles.subtitle}>
          Information handling practices for the Jai Hind Car Rental website and self-drive concierge services.
        </p>
      </header>

      {/* Staging & Direct Communication Notice */}
      <div className={styles.stagingNotice}>
        <span className={`material-symbols-outlined ${styles.noticeIcon}`} aria-hidden="true">
          shield
        </span>
        <p className={styles.noticeText}>
          <strong>Client-Side Concierge Architecture:</strong> This website does not operate user accounts,
          backend databases, or online payment gateways. All enquiry data is processed locally in your browser
          and transferred directly via WhatsApp or email communication channels of your choice.
        </p>
      </div>

      <GlassPanel level={2} className={styles.articleCard}>
        {/* Section 1 */}
        <article className={styles.section}>
          <h2 className={styles.sectionTitle}>1. Information We Collect and Process</h2>
          <p className={styles.sectionBody}>
            When using our website, we only collect and process information that you voluntarily choose
            to communicate to us through our direct contact channels:
          </p>
          <ul className={styles.list}>
            <li>
              <strong>Client-Side Enquiry Form:</strong> If you use our contact form, your name, telephone
              number, selected vehicle, and travel notes are formatted into a WhatsApp message link. This
              data is generated entirely within your browser and is not retained on our web server.
            </li>
            <li>
              <strong>Direct WhatsApp &amp; Phone Inquiries:</strong> Communications sent to +91 7387614003
              are handled directly through WhatsApp Messenger or phone calls.
            </li>
            <li>
              <strong>Email Inquiries:</strong> Correspondence sent to jaihindcarrentals@gmail.com is stored
              within our standard business email inbox solely to manage your rental reservation.
            </li>
          </ul>
        </article>

        {/* Section 2 */}
        <article className={styles.section}>
          <h2 className={styles.sectionTitle}>2. Browser Storage &amp; Cookies</h2>
          <p className={styles.sectionBody}>
            We respect your digital privacy and maintain a minimal storage footprint:
          </p>
          <ul className={styles.list}>
            <li>
              <strong>Theme Preference:</strong> We store a single setting in your browser&apos;s localStorage
              (<code>theme: &apos;dark&apos; | &apos;light&apos;</code>) to preserve your preferred visual appearance.
            </li>
            <li>
              <strong>Zero Tracking Cookies:</strong> We do not deploy third-party advertising cookies, cross-site
              trackers, or commercial marketing pixels on this website.
            </li>
          </ul>
        </article>

        {/* Section 3 */}
        <article className={styles.section}>
          <h2 className={styles.sectionTitle}>3. In-Person Identity Verification (No Document Uploads)</h2>
          <p className={styles.sectionBody}>
            To protect your sensitive identity documents, <strong>this website does NOT offer or require
            online document upload facilities</strong>. We never ask you to upload scans of your Aadhaar card,
            PAN card, or Passport through this website.
          </p>
          <p className={styles.sectionBody}>
            Physical inspection of your valid original Driving License and government ID occurs solely in-person
            during vehicle handover in Pune, strictly for compliance with Indian Motor Vehicles regulations
            and fleet security.
          </p>
        </article>

        {/* Section 4 */}
        <article className={styles.section}>
          <h2 className={styles.sectionTitle}>4. Third-Party External Links</h2>
          <p className={styles.sectionBody}>
            Our website provides direct interactive links to third-party services:
          </p>
          <ul className={styles.list}>
            <li>
              <strong>WhatsApp (Meta Platforms, Inc.):</strong> Clicking our enquiry actions opens WhatsApp
              (<code>https://wa.me/917387614003</code>) subject to WhatsApp&apos;s own privacy policy and terms.
            </li>
            <li>
              <strong>Instagram (@jai_hind_self_drive):</strong> External links to our social profile are
              governed by Instagram&apos;s data policies.
            </li>
          </ul>
        </article>

        {/* Section 5 */}
        <article className={styles.section}>
          <h2 className={styles.sectionTitle}>5. Contact Our Fleet Coordinator</h2>
          <p className={styles.sectionBody}>
            For any questions regarding our data transparency practices or your rental reservation records,
            contact our coordinator directly:
          </p>
          <ul className={styles.list}>
            <li>Phone &amp; WhatsApp: +91 7387614003</li>
            <li>Email: jaihindcarrentals@gmail.com</li>
            <li>Location: Pune, Maharashtra, India</li>
          </ul>
        </article>

        <div className={styles.metaBar}>
          <span>Last Updated: November 2026</span>
          <Link to="/explore-cars">
            <Button variant="secondary" size="sm">
              Explore Our Fleet →
            </Button>
          </Link>
        </div>
      </GlassPanel>
    </div>
  );
};
