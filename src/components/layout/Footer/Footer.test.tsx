import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Footer } from './Footer';

const renderFooter = () => {
  return render(
    <MemoryRouter>
      <Footer />
    </MemoryRouter>
  );
};

describe('Footer Component', () => {
  it('renders the brand name, tagline, and no invented emblem', () => {
    renderFooter();
    expect(screen.queryByText('JH')).not.toBeInTheDocument();
    expect(screen.getByText('Jai Hind Car Rental')).toBeInTheDocument();
    expect(screen.getByText('DRIVE YOUR JOURNEY WITH COMFORT & STYLE')).toBeInTheDocument();
  });

  it('renders official Instagram handle linking to @jai_hind_self_drive', () => {
    renderFooter();
    const instaLink = screen.getByRole('link', { name: /follow jai hind self drive on instagram/i });
    expect(instaLink).toBeInTheDocument();
    expect(instaLink).toHaveAttribute('href', 'https://www.instagram.com/jai_hind_self_drive/');
  });

  it('renders verified concierge contact details', () => {
    renderFooter();
    const phoneLink = screen.getByRole('link', { name: /^\+91 7387614003$/i });
    expect(phoneLink).toHaveAttribute('href', 'tel:+917387614003');

    const emailLink = screen.getByRole('link', { name: /jaihindcarrentals@gmail\.com/i });
    expect(emailLink).toHaveAttribute('href', 'mailto:jaihindcarrentals@gmail.com');

    expect(screen.getByText(/Pune, Maharashtra, India/i)).toBeInTheDocument();
  });

  it('renders all 6 confirmed Pune service areas and 24-hr rental clock', () => {
    renderFooter();
    expect(screen.getByRole('heading', { name: /pune service areas/i })).toBeInTheDocument();
    expect(screen.getByText(/Warje \(Central Area\)/i)).toBeInTheDocument();
    expect(screen.getByText(/Hinjewadi IT Park/i)).toBeInTheDocument();
    expect(screen.getByText(/Karvenagar/i)).toBeInTheDocument();
    expect(screen.getByText(/Katraj/i)).toBeInTheDocument();
    expect(screen.getByText(/Wagholi/i)).toBeInTheDocument();
    expect(screen.getByText(/Kharadi EON Zone/i)).toBeInTheDocument();

    expect(screen.getByText(/24-Hour Rental Clock: 12 PM to 12 PM/i)).toBeInTheDocument();
  });

  it('renders legal and navigation links with dynamic current year', () => {
    renderFooter();
    const privacyLinks = screen.getAllByRole('link', { name: /privacy policy/i });
    expect(privacyLinks.length).toBeGreaterThan(0);
    privacyLinks.forEach((link) => expect(link).toHaveAttribute('href', '/privacy-policy'));

    const termsLinks = screen.getAllByRole('link', { name: /terms & conditions/i });
    expect(termsLinks.length).toBeGreaterThan(0);
    termsLinks.forEach((link) => expect(link).toHaveAttribute('href', '/terms-and-conditions'));

    const currentYear = new Date().getFullYear().toString();
    expect(screen.getByText(new RegExp(currentYear))).toBeInTheDocument();
  });
});
