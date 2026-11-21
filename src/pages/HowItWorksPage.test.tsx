import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { HowItWorksPage } from './HowItWorksPage';
import { ThemeProvider } from '../context/ThemeContext';

const renderPage = () => {
  return render(
    <ThemeProvider>
      <MemoryRouter initialEntries={['/how-it-works']}>
        <HowItWorksPage />
      </MemoryRouter>
    </ThemeProvider>
  );
};

describe('HowItWorksPage Component', () => {
  it('renders heading, badge, and 7-step self-drive process', () => {
    renderPage();

    expect(screen.getByText('STEP-BY-STEP PROCESS')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1, name: /How Self-Drive Rental Works/i })).toBeInTheDocument();

    // Verify 7 steps
    expect(screen.getByText('01')).toBeInTheDocument();
    expect(screen.getByText('Explore the Fleet')).toBeInTheDocument();
    expect(screen.getByText('02')).toBeInTheDocument();
    expect(screen.getByText('Select Your Vehicle')).toBeInTheDocument();
    expect(screen.getByText('03')).toBeInTheDocument();
    expect(screen.getByText('Enquire on WhatsApp')).toBeInTheDocument();
    expect(screen.getByText('04')).toBeInTheDocument();
    expect(screen.getByText('Confirm Availability & Details')).toBeInTheDocument();
    expect(screen.getByText('05')).toBeInTheDocument();
    expect(screen.getByText('Complete Agreed Rental Formalities')).toBeInTheDocument();
    expect(screen.getByText('06')).toBeInTheDocument();
    expect(screen.getByText('Enjoy Your Self-Drive Journey')).toBeInTheDocument();
    expect(screen.getByText('07')).toBeInTheDocument();
    expect(screen.getByText('Vehicle Return & Prompt Deposit Refund')).toBeInTheDocument();
  });

  it('renders 24-hour rental clock explanation and requirements checklist', () => {
    renderPage();

    expect(screen.getByText(/The 24-Hour Rental Clock: 12 PM to 12 PM/i)).toBeInTheDocument();
    expect(screen.getByText(/All daily rental rates are calculated on a strict 24-hour cycle/i)).toBeInTheDocument();
  });

  it('renders primary CTAs linking to Explore Cars and WhatsApp', () => {
    renderPage();

    const exploreLink = screen.getByRole('link', { name: /Explore Our Fleet \(8 Cars\)/i });
    expect(exploreLink).toHaveAttribute('href', '/explore-cars');

    const whatsappLink = screen.getByRole('link', { name: /WhatsApp Concierge/i });
    expect(whatsappLink).toHaveAttribute('href', 'https://wa.me/917387614003');
  });
});
