import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { GlassPanel } from '../components/ui/GlassPanel/GlassPanel';
import { Badge } from '../components/ui/Badge/Badge';
import { Button } from '../components/ui/Button/Button';
import { WhatsAppIcon } from '../components/ui/icons/WhatsAppIcon';
import styles from './HowItWorksPage.module.css';

interface StepItem {
  number: string;
  title: string;
  description: string;
  icon: string;
}

const STEPS: StepItem[] = [
  {
    number: '01',
    title: 'Explore the Fleet',
    description:
      'Browse our 8 confirmed top-model manual vehicles in Pune. Inspect multi-angle studio photographs, verified seating configurations, and transparent 24-hour rental rates.',
    icon: 'directions_car',
  },
  {
    number: '02',
    title: 'Select Your Vehicle',
    description:
      'Choose the ideal vehicle for your travel itinerary: a 4-seater rugged Mahindra Thar (Diesel), a 5-seater premium hatchback or compact urban SUV, or a 7-seater Maruti Ertiga MPV.',
    icon: 'checklist',
  },
  {
    number: '03',
    title: 'Enquire on WhatsApp',
    description:
      'Click "Enquire on WhatsApp" on any vehicle card or detail page. This instantly opens a direct chat with our Pune team containing prefilled details of the selected vehicle.',
    icon: 'chat',
  },
  {
    number: '04',
    title: 'Confirm Availability & Details',
    description:
      'Our team immediately verifies real-time fleet availability for your requested dates, answers specific queries, and confirms your preferred Pune pickup hub or doorstep delivery schedule.',
    icon: 'verified',
  },
  {
    number: '05',
    title: 'Complete Agreed Rental Formalities',
    description:
      'Present your valid Driving License and Aadhaar verification at the time of vehicle handoff. Review vehicle condition and handover inspection checklist together.',
    icon: 'badge',
  },
  {
    number: '06',
    title: 'Enjoy Your Self-Drive Journey',
    description:
      'Take the keys and drive with complete peace of mind. All rentals operate on our clear 24-hour rental clock (12:00 PM noon to 12:00 PM the following day).',
    icon: 'route',
  },
  {
    number: '07',
    title: 'Vehicle Return & Prompt Deposit Refund',
    description:
      'Return the vehicle at the agreed time to your confirmed Pune service hub or delivery point. Upon inspection, your security deposit is refunded promptly.',
    icon: 'published_with_changes',
  },
];

export const HowItWorksPage: React.FC = () => {
  useEffect(() => {
    document.title = 'How It Works — Jai Hind Car Rental Pune';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className={styles.pageContainer} data-testid="how-it-works-page">
      {/* Header Block */}
      <header className={styles.headerBlock}>
        <Badge variant="gold">STEP-BY-STEP PROCESS</Badge>
        <h1 className={styles.title}>How Self-Drive Rental Works</h1>
        <p className={styles.subtitle}>
          Renting a vehicle with Jai Hind Car Rental is transparent, straightforward, and built
          around direct concierge communication. Here is your step-by-step journey from fleet
          browsing to returning the keys.
        </p>
      </header>

      {/* 24-Hour Rental Clock Notice */}
      <GlassPanel level={2} className={styles.clockCard}>
        <div className={styles.clockIconCircle}>
          <span className="material-symbols-outlined" style={{ fontSize: '2rem' }}>
            schedule
          </span>
        </div>
        <div>
          <h2 className={styles.clockTitle}>The 24-Hour Rental Clock: 12 PM to 12 PM</h2>
          <p className={styles.clockDesc}>
            All daily rental rates are calculated on a strict 24-hour cycle from 12:00 PM noon on the
            pickup day to 12:00 PM noon on the return day. This guarantees complete rate transparency
            without ambiguous hourly surcharges. Complete applicable rental conditions must be confirmed
            directly with Jai Hind Car Rental prior to departure.
          </p>
        </div>
      </GlassPanel>

      {/* Steps List */}
      <section className={styles.stepsGrid} aria-label="Step-by-step rental process">
        {STEPS.map((step) => (
          <GlassPanel key={step.number} level={1} className={styles.stepCard}>
            <div className={styles.stepNumberCol}>
              <span className={styles.stepNumber}>{step.number}</span>
            </div>
            <div className={styles.stepContent}>
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepDescription}>{step.description}</p>
            </div>
          </GlassPanel>
        ))}
      </section>

      {/* Bottom Actions Banner */}
      <GlassPanel level={2} className={styles.bottomBanner}>
        <h2 className={styles.bannerTitle}>Ready to Find Your Drive?</h2>
        <p className={styles.bannerSubtitle}>
          Explore all 8 confirmed top-model manual vehicles or contact our concierge directly on WhatsApp.
        </p>
        <div className={styles.bannerActions}>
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
              WhatsApp Concierge
            </Button>
          </a>
          <Link to="/faqs">
            <Button variant="outline" size="lg">
              Browse FAQs
            </Button>
          </Link>
        </div>
      </GlassPanel>
    </div>
  );
};
