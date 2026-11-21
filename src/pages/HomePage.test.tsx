import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { HomePage } from './HomePage';
import { ThemeProvider } from '../context/ThemeContext';

const renderHomePage = () => {
  return render(
    <ThemeProvider>
      <MemoryRouter initialEntries={['/']}>
        <HomePage />
      </MemoryRouter>
    </ThemeProvider>
  );
};

describe('HomePage Component', () => {
  it('renders hero section with tagline, heading, and primary CTAs', () => {
    renderHomePage();

    expect(screen.getByText("PUNE'S PREMIER SELF-DRIVE FLEET")).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1, name: /Drive Your Journey with Comfort & Style/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Explore Our Fleet/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /WhatsApp Concierge/i })).toBeInTheDocument();
  });

  it('renders curated 4-vehicle showcase cards with verified specs', () => {
    renderHomePage();

    // Featured section heading
    expect(screen.getByRole('heading', { level: 2, name: /Featured Rental Fleet/i })).toBeInTheDocument();

    // Four featured vehicles
    expect(screen.getByText('Maruti Suzuki Ertiga')).toBeInTheDocument();
    expect(screen.getByText('Mahindra Thar')).toBeInTheDocument();
    expect(screen.getByText('Maruti Suzuki Fronx')).toBeInTheDocument();
    expect(screen.getByText('Maruti Suzuki Baleno')).toBeInTheDocument();
  });

  it('strictly contains no mentions of sedans or non-existent fleet types', () => {
    renderHomePage();
    const pageText = document.body.textContent || '';
    expect(pageText.toLowerCase()).not.toContain('sedan');
    expect(pageText.toLowerCase()).not.toContain('sedans');
  });

  it('renders 3-step rental journey preview and Pune coverage hubs', () => {
    renderHomePage();

    expect(screen.getByRole('heading', { level: 2, name: /How Self-Drive Works/i })).toBeInTheDocument();
    expect(screen.getByText('Choose Your Car')).toBeInTheDocument();
    expect(screen.getAllByText('Enquire on WhatsApp').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('Pickup & Drive')).toBeInTheDocument();

    // Pune hubs
    expect(screen.getByText('Warje (Central Area)')).toBeInTheDocument();
    expect(screen.getByText('Hinjewadi IT Park')).toBeInTheDocument();
  });
});
