import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Header } from './Header';
import { ThemeProvider } from '../../../context/ThemeContext';

const renderHeader = (initialRoute = '/') => {
  return render(
    <ThemeProvider>
      <MemoryRouter initialEntries={[initialRoute]}>
        <Header />
      </MemoryRouter>
    </ThemeProvider>
  );
};

describe('Header Component', () => {
  it('renders the brand wordmark and tagline linking to home without invented emblem', () => {
    renderHeader();
    const brandLink = screen.getByRole('link', { name: /jai hind car rental home/i });
    expect(brandLink).toBeInTheDocument();
    expect(brandLink).toHaveAttribute('href', '/');
    expect(screen.getByText('Jai Hind Car Rental')).toBeInTheDocument();
    expect(screen.getByText('DRIVE YOUR JOURNEY WITH COMFORT & STYLE')).toBeInTheDocument();
    expect(screen.queryByText('JH')).not.toBeInTheDocument();
  });

  it('renders all 6 desktop navigation links with correct paths', () => {
    renderHeader();
    const expectedLinks = [
      { text: 'Home', href: '/' },
      { text: 'Explore Cars', href: '/explore-cars' },
      { text: 'How It Works', href: '/how-it-works' },
      { text: 'About Us', href: '/about' },
      { text: 'FAQs', href: '/faqs' },
      { text: 'Contact', href: '/contact' },
    ];

    expectedLinks.forEach(({ text, href }) => {
      const link = screen.getByRole('link', { name: text, hidden: true });
      expect(link).toBeInTheDocument();
      expect(link).toHaveAttribute('href', href);
    });
  });

  it('renders the theme toggle button and switches theme on click', () => {
    renderHeader();
    const themeBtn = screen.getByRole('button', { name: /switch to (light|dark) mode/i });
    expect(themeBtn).toBeInTheDocument();

    // Default theme is dark
    expect(themeBtn).toHaveAttribute('aria-label', 'Switch to light mode');

    // Click to toggle
    fireEvent.click(themeBtn);
    expect(themeBtn).toHaveAttribute('aria-label', 'Switch to dark mode');
  });

  it('renders the WhatsApp enquiry CTA linking to verified phone number', () => {
    renderHeader();
    const ctaLink = screen.getByText('Enquire Now').closest('a');
    expect(ctaLink).toBeInTheDocument();
    expect(ctaLink).toHaveAttribute('href', 'https://wa.me/917387614003');
    expect(ctaLink).toHaveAttribute('target', '_blank');
  });

  it('toggles the mobile drawer when clicking the hamburger button', () => {
    renderHeader();
    const hamburger = screen.getByRole('button', { name: /open navigation menu/i });
    expect(hamburger).toHaveAttribute('aria-expanded', 'false');

    // Open drawer
    fireEvent.click(hamburger);
    expect(hamburger).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('dialog')).toBeInTheDocument();

    // Close drawer via close button inside drawer
    const closeBtn = screen.getByRole('button', { name: /close drawer menu/i });
    fireEvent.click(closeBtn);
    expect(hamburger).toHaveAttribute('aria-expanded', 'false');
  });
});
