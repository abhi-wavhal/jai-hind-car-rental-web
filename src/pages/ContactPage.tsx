import React, { useState, useEffect } from 'react';
import { GlassPanel } from '../components/ui/GlassPanel/GlassPanel';
import { Badge } from '../components/ui/Badge/Badge';
import { Button } from '../components/ui/Button/Button';
import { WhatsAppIcon } from '../components/ui/icons/WhatsAppIcon';
import { getAllVehicles } from '../utils/vehicleQueries';
import styles from './ContactPage.module.css';

const PUNE_HUBS = [
  'Warje (Central Area)',
  'Hinjewadi IT Park',
  'Karvenagar',
  'Katraj',
  'Wagholi',
  'Kharadi EON Zone',
];

export const ContactPage: React.FC = () => {
  const vehicles = getAllVehicles();

  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [selectedVehicle, setSelectedVehicle] = useState('Any Available Car');
  const [preferredDate, setPreferredDate] = useState('');
  const [message, setMessage] = useState('');

  const [errors, setErrors] = useState<{ fullName?: string; phoneNumber?: string }>({});

  useEffect(() => {
    document.title = 'Contact Concierge — Jai Hind Car Rental Pune';
    window.scrollTo(0, 0);
  }, []);

  const validate = () => {
    const errs: { fullName?: string; phoneNumber?: string } = {};
    if (!fullName.trim()) {
      errs.fullName = 'Please enter your name.';
    }
    const phoneClean = phoneNumber.replace(/[\s-]/g, '');
    if (!phoneClean) {
      errs.phoneNumber = 'Please enter your phone number.';
    } else if (!/^[+]?[0-9]{10,13}$/.test(phoneClean)) {
      errs.phoneNumber = 'Please enter a valid 10-digit mobile number.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const parts = [
      `Hello Jai Hind Car Rental, my name is ${fullName.trim()} (${phoneNumber.trim()}).`,
      `I am interested in renting the ${selectedVehicle}.`,
    ];
    if (preferredDate) {
      parts.push(`Preferred rental date: ${preferredDate}.`);
    }
    if (message.trim()) {
      parts.push(`Notes: ${message.trim()}`);
    }

    const fullText = parts.join(' ');
    const whatsappUrl = `https://wa.me/917387614003?text=${encodeURIComponent(fullText)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className={styles.pageContainer} data-testid="contact-page">
      {/* Header Block */}
      <header className={styles.headerBlock}>
        <Badge variant="gold">PUNE CONCIERGE</Badge>
        <h1 className={styles.title}>Contact Jai Hind Car Rental</h1>
        <p className={styles.subtitle}>
          Connect directly with our Pune fleet operations team for self-drive bookings, availability
          checks, and doorstep delivery coordination.
        </p>
      </header>

      <div className={styles.contactGrid}>
        {/* Left Column: Direct Official Channels & Service Hubs */}
        <div className={styles.infoColumn}>
          <GlassPanel level={2} className={styles.infoCard}>
            <h2 className={styles.cardSectionTitle}>Direct Communication Channels</h2>
            <ul className={styles.channelList}>
              <li className={styles.channelItem}>
                <div className={styles.channelIconCircle} aria-hidden="true">
                  <WhatsAppIcon size={22} />
                </div>
                <div className={styles.channelContent}>
                  <span className={styles.channelLabel}>WhatsApp Concierge (Fastest)</span>
                  <a
                    href="https://wa.me/917387614003"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.channelLink}
                    data-testid="contact-whatsapp-link"
                  >
                    +91 7387614003
                  </a>
                  <span className={styles.channelNote}>Instant chat for availability and quotes</span>
                </div>
              </li>

              <li className={styles.channelItem}>
                <div className={styles.channelIconCircle} aria-hidden="true">
                  <span className="material-symbols-outlined" style={{ fontSize: '1.5rem' }}>call</span>
                </div>
                <div className={styles.channelContent}>
                  <span className={styles.channelLabel}>Direct Telephone</span>
                  <a
                    href="tel:+917387614003"
                    className={styles.channelLink}
                    data-testid="contact-tel-link"
                  >
                    +91 7387614003
                  </a>
                  <span className={styles.channelNote}>Call our Pune fleet coordinator</span>
                </div>
              </li>

              <li className={styles.channelItem}>
                <div className={styles.channelIconCircle} aria-hidden="true">
                  <span className="material-symbols-outlined" style={{ fontSize: '1.5rem' }}>mail</span>
                </div>
                <div className={styles.channelContent}>
                  <span className={styles.channelLabel}>Official Email</span>
                  <a
                    href="mailto:jaihindcarrentals@gmail.com"
                    className={styles.channelLink}
                    data-testid="contact-email-link"
                  >
                    jaihindcarrentals@gmail.com
                  </a>
                  <span className={styles.channelNote}>For inquiries, receipts, and coordination</span>
                </div>
              </li>

              <li className={styles.channelItem}>
                <div className={styles.channelIconCircle} aria-hidden="true">
                  <span className="material-symbols-outlined" style={{ fontSize: '1.5rem' }}>photo_camera</span>
                </div>
                <div className={styles.channelContent}>
                  <span className={styles.channelLabel}>Instagram</span>
                  <a
                    href="https://www.instagram.com/jai_hind_self_drive/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.channelLink}
                    data-testid="contact-instagram-link"
                  >
                    @jai_hind_self_drive
                  </a>
                  <span className={styles.channelNote}>Follow our self-drive community</span>
                </div>
              </li>
            </ul>
          </GlassPanel>

          {/* Strategic Pune Hubs */}
          <GlassPanel level={1} className={styles.serviceHubsCard}>
            <h3 className={styles.cardSectionTitle}>Pune Delivery &amp; Pickup Areas</h3>
            <p className={styles.channelNote} style={{ margin: '0 0 var(--space-xs) 0' }}>
              Pickup and doorstep handoffs coordinated across:
            </p>
            <div className={styles.hubsList}>
              {PUNE_HUBS.map((hub) => (
                <div key={hub} className={styles.hubChip}>
                  <span className={styles.hubDot} />
                  <span>{hub}</span>
                </div>
              ))}
            </div>
          </GlassPanel>
        </div>

        {/* Right Column: Interactive Enquiry Generator */}
        <GlassPanel level={2} className={styles.formCard}>
          <h2 className={styles.formTitle}>Send an Instant Fleet Enquiry</h2>
          <p className={styles.formSubtitle}>
            Fill out your details below to compose your customized reservation enquiry. Clicking
            the button will format and open your message directly in WhatsApp.
          </p>

          <form onSubmit={handleSubmit} className={styles.form} noValidate data-testid="contact-form">
            <div className={styles.fieldGroup}>
              <label htmlFor="fullName" className={styles.fieldLabel}>
                Your Full Name *
              </label>
              <input
                id="fullName"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Rahul Sharma"
                className={styles.fieldInput}
                required
              />
              {errors.fullName && <p className={styles.fieldError}>{errors.fullName}</p>}
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor="phoneNumber" className={styles.fieldLabel}>
                Phone / WhatsApp Number *
              </label>
              <input
                id="phoneNumber"
                type="tel"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="e.g. 9876543210"
                className={styles.fieldInput}
                required
              />
              {errors.phoneNumber && <p className={styles.fieldError}>{errors.phoneNumber}</p>}
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor="vehicleSelect" className={styles.fieldLabel}>
                Vehicle of Interest
              </label>
              <select
                id="vehicleSelect"
                value={selectedVehicle}
                onChange={(e) => setSelectedVehicle(e.target.value)}
                className={styles.fieldSelect}
              >
                <option value="Any Available Car">Any Available Car (Pune Fleet)</option>
                {vehicles.map((v) => (
                  <option key={v.id} value={v.confirmedLabel}>
                    {v.confirmedLabel} — ₹{v.offerPriceINR.toLocaleString('en-IN')}/24 hrs
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor="preferredDate" className={styles.fieldLabel}>
                Preferred Rental Start Date (12:00 PM Noon)
              </label>
              <input
                id="preferredDate"
                type="date"
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
                className={styles.fieldInput}
              />
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor="messageNotes" className={styles.fieldLabel}>
                Additional Travel Notes or Delivery Hub (Optional)
              </label>
              <textarea
                id="messageNotes"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="e.g. Pickup near Hinjewadi Phase 1, 3 days outstation trip to Mahabaleshwar"
                className={styles.fieldTextarea}
              />
            </div>

            <p className={styles.formDisclaimer}>
              <strong>Note:</strong> Your enquiry message will open in WhatsApp for you to review
              and send. No online payment or document upload is required on this website.
            </p>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              leftIcon={<WhatsAppIcon size={20} />}
              style={{ width: '100%', justifyContent: 'center' }}
            >
              Open Enquiry in WhatsApp →
            </Button>
          </form>
        </GlassPanel>
      </div>
    </div>
  );
};
