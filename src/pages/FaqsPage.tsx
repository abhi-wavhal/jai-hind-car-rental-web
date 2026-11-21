import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { GlassPanel } from '../components/ui/GlassPanel/GlassPanel';
import { Badge } from '../components/ui/Badge/Badge';
import { Button } from '../components/ui/Button/Button';
import { WhatsAppIcon } from '../components/ui/icons/WhatsAppIcon';
import styles from './FaqsPage.module.css';

interface FaqItem {
  id: string;
  category: 'vehicles' | 'pricing' | 'enquiries' | 'service' | 'process';
  question: string;
  answer: string;
}

const FAQS: FaqItem[] = [
  // Vehicles
  {
    id: 'v-1',
    category: 'vehicles',
    question: 'What vehicles are available in your Pune self-drive fleet?',
    answer:
      'We offer eight confirmed top-model manual vehicles: White Maruti Suzuki Ertiga (2026, 7-seater), Black Maruti Suzuki Ertiga (2026, 7-seater), Black Maruti Suzuki Baleno (2026, 5-seater), White Maruti Suzuki Baleno (2026, 5-seater), White Maruti Suzuki Fronx (2026, 5-seater), Black Maruti Suzuki Fronx (2026, 5-seater), Black Mahindra Thar (2023, 4-seater Diesel), and Red Maruti Suzuki Swift (2022, 5-seater).',
  },
  {
    id: 'v-2',
    category: 'vehicles',
    question: 'Are all vehicles manual transmission?',
    answer:
      'Yes, all eight confirmed vehicles in our Pune fleet feature manual transmissions. Every car is thoroughly sanitized and checked before each rental.',
  },
  {
    id: 'v-3',
    category: 'vehicles',
    question: 'Which rental cars accommodate seven passengers?',
    answer:
      'Both the White Maruti Suzuki Ertiga (2026) and Black Maruti Suzuki Ertiga (2026) are 7-seater Premium MPVs, ideal for family vacations, group trips, and executive airport transfers.',
  },
  {
    id: 'v-4',
    category: 'vehicles',
    question: 'Which vehicle is confirmed as Diesel?',
    answer:
      'The Black Mahindra Thar (2023) is confirmed as a Diesel powertrain. For all other vehicles, specific fuel configuration (Petrol or CNG) is confirmed directly with our team during your enquiry.',
  },
  {
    id: 'v-5',
    category: 'vehicles',
    question: 'Can I view multiple exterior angles of each car before enquiring?',
    answer:
      'Yes, our Explore Cars catalogue and vehicle detail pages feature 4 distinct exterior angles per car (front three-quarter, left profile, rear three-quarter, right profile) plus an accessible full-screen photo viewer.',
  },

  // Pricing
  {
    id: 'p-1',
    category: 'pricing',
    question: 'How is the 24-hour rental period calculated?',
    answer:
      'Our rental rates operate on a strict 24-hour clock from 12:00 PM noon on your pickup day to 12:00 PM noon the following day. This provides complete billing transparency without ambiguous hourly fees.',
  },
  {
    id: 'p-2',
    category: 'pricing',
    question: 'What are the listed and current offer rates for each car?',
    answer:
      'Our current 24-hour offer rates are: Red Swift (2022) at ₹2,199 (list ₹2,499); Baleno (2026) and Fronx (2026) models at ₹2,499 (list ₹2,799); Ertiga (2026) 7-seaters at ₹3,499 (list ₹3,999); and the Mahindra Thar (2023) at ₹4,999 (list ₹5,499).',
  },
  {
    id: 'p-3',
    category: 'pricing',
    question: 'Are there hidden booking fees on this website?',
    answer:
      'No. We charge zero online booking or processing fees on our website. All enquiries connect directly to our concierge on WhatsApp where your itinerary and applicable rental conditions are finalized.',
  },

  // Enquiries
  {
    id: 'e-1',
    category: 'enquiries',
    question: 'How do I enquire about or check availability for a car?',
    answer:
      'Simply click "Enquire on WhatsApp" on any vehicle card or vehicle detail page. This opens WhatsApp with a prefilled message specifying your chosen vehicle. Our Pune team responds promptly with current availability.',
  },
  {
    id: 'e-2',
    category: 'enquiries',
    question: 'Can I contact Jai Hind Car Rental via phone or email?',
    answer:
      'Yes. You can call or WhatsApp us directly at +91 7387614003, or email us at jaihindcarrentals@gmail.com.',
  },

  // Service Coverage
  {
    id: 's-1',
    category: 'service',
    question: 'Which areas in Pune are covered for pickup and delivery?',
    answer:
      'Our confirmed service coverage includes Warje, Hinjewadi IT Park, Karvenagar, Katraj, Wagholi, Kharadi EON Zone, and other Pune service areas. Doorstep delivery or hub pickup can be coordinated during enquiry.',
  },

  // Rental Process
  {
    id: 'pr-1',
    category: 'process',
    question: 'What documents are required to rent a self-drive vehicle?',
    answer:
      'You must present a valid government-issued Driving License and Aadhaar card (or original ID) for identity verification during vehicle handoff.',
  },
  {
    id: 'pr-2',
    category: 'process',
    question: 'What should I confirm before finalizing my rental?',
    answer:
      'We recommend confirming your requested rental dates (12 PM to 12 PM cycle), pickup/drop point, security deposit terms, and fuel return expectations directly with our concierge team before starting your trip.',
  },
];

export const FaqsPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [openFaqIds, setOpenFaqIds] = useState<Set<string>>(new Set(['v-1', 'p-1']));

  useEffect(() => {
    document.title = 'Frequently Asked Questions — Jai Hind Car Rental Pune';
    window.scrollTo(0, 0);
  }, []);

  const toggleFaq = (id: string) => {
    setOpenFaqIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const filteredFaqs = selectedCategory === 'all'
    ? FAQS
    : FAQS.filter((f) => f.category === selectedCategory);

  return (
    <div className={styles.pageContainer} data-testid="faqs-page">
      {/* Header Block */}
      <header className={styles.headerBlock}>
        <Badge variant="gold">HELP &amp; SUPPORT</Badge>
        <h1 className={styles.title}>Frequently Asked Questions</h1>
        <p className={styles.subtitle}>
          Find clear, verified answers regarding our 8-car manual fleet, 24-hour rental clock,
          pricing, Pune service hubs, and WhatsApp enquiry process.
        </p>
      </header>

      {/* Category Filter Tabs */}
      <div className={styles.tabRow} role="tablist" aria-label="FAQ Categories">
        <button
          type="button"
          role="tab"
          aria-selected={selectedCategory === 'all'}
          className={`${styles.tabButton} ${selectedCategory === 'all' ? styles.tabActive : ''}`}
          onClick={() => setSelectedCategory('all')}
        >
          All Questions ({FAQS.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={selectedCategory === 'vehicles'}
          className={`${styles.tabButton} ${selectedCategory === 'vehicles' ? styles.tabActive : ''}`}
          onClick={() => setSelectedCategory('vehicles')}
        >
          Vehicles &amp; Fleet
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={selectedCategory === 'pricing'}
          className={`${styles.tabButton} ${selectedCategory === 'pricing' ? styles.tabActive : ''}`}
          onClick={() => setSelectedCategory('pricing')}
        >
          24-Hr Pricing
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={selectedCategory === 'enquiries'}
          className={`${styles.tabButton} ${selectedCategory === 'enquiries' ? styles.tabActive : ''}`}
          onClick={() => setSelectedCategory('enquiries')}
        >
          Enquiries &amp; WhatsApp
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={selectedCategory === 'service'}
          className={`${styles.tabButton} ${selectedCategory === 'service' ? styles.tabActive : ''}`}
          onClick={() => setSelectedCategory('service')}
        >
          Pune Service Hubs
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={selectedCategory === 'process'}
          className={`${styles.tabButton} ${selectedCategory === 'process' ? styles.tabActive : ''}`}
          onClick={() => setSelectedCategory('process')}
        >
          Rental Process
        </button>
      </div>

      {/* Accordion Questions List */}
      <section className={styles.accordionList} aria-label="Accordion Questions">
        {filteredFaqs.map((faq) => {
          const isOpen = openFaqIds.has(faq.id);
          return (
            <div
              key={faq.id}
              className={`${styles.accordionItem} ${isOpen ? styles.accordionItemOpen : ''}`}
            >
              <button
                type="button"
                id={`faq-trigger-${faq.id}`}
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${faq.id}`}
                className={styles.accordionTrigger}
                onClick={() => toggleFaq(faq.id)}
              >
                <span>{faq.question}</span>
                <span
                  className={`material-symbols-outlined ${styles.chevronIcon} ${isOpen ? styles.chevronRotated : ''}`}
                  aria-hidden="true"
                >
                  expand_more
                </span>
              </button>
              {isOpen && (
                <div
                  id={`faq-panel-${faq.id}`}
                  role="region"
                  aria-labelledby={`faq-trigger-${faq.id}`}
                  className={styles.accordionContent}
                >
                  <p style={{ margin: 0 }}>{faq.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </section>

      {/* Bottom CTA Card */}
      <GlassPanel level={2} className={styles.bottomCard}>
        <h2 className={styles.cardTitle}>Have a Specific Question?</h2>
        <p className={styles.cardSubtitle}>
          Our Pune concierge is available directly on WhatsApp to answer special itinerary requirements,
          doorstep delivery queries, and corporate rentals.
        </p>
        <div className={styles.cardActions}>
          <a
            href="https://wa.me/917387614003"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="primary" size="lg" leftIcon={<WhatsAppIcon size={18} />}>
              Ask on WhatsApp (+91 7387614003)
            </Button>
          </a>
          <Link to="/explore-cars">
            <Button variant="secondary" size="lg">
              Explore Our Fleet
            </Button>
          </Link>
          <Link to="/contact">
            <Button variant="outline" size="lg">
              Contact Concierge
            </Button>
          </Link>
        </div>
      </GlassPanel>
    </div>
  );
};
