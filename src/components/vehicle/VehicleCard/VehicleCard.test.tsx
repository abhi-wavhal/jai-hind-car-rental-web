import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { VehicleCard } from './VehicleCard';
import { VEHICLES } from '../../../data/vehicles';
import { ThemeProvider } from '../../../context/ThemeContext';

const renderCard = (vehicle = VEHICLES[0]) => {
  return render(
    <ThemeProvider>
      <MemoryRouter>
        <VehicleCard vehicle={vehicle} />
      </MemoryRouter>
    </ThemeProvider>
  );
};

describe('VehicleCard Component', () => {
  it('renders vehicle card with display name, year, color, and category badge', () => {
    const ertiga = VEHICLES[0]; // White Ertiga
    renderCard(ertiga);

    expect(screen.getByRole('heading', { name: ertiga.displayName })).toBeInTheDocument();
    expect(screen.getAllByText(new RegExp(ertiga.exteriorColor)).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText(/2026 Model/i)).toBeInTheDocument();
    expect(screen.getByText(ertiga.category)).toBeInTheDocument();
  });

  it('renders certified seating and manual transmission specifications', () => {
    const ertiga = VEHICLES[0]; // 7-seater
    renderCard(ertiga);

    expect(screen.getByText('7 Seats')).toBeInTheDocument();
    expect(screen.getByText('Manual')).toBeInTheDocument();
  });

  it('displays confirmed Diesel powertrain for Mahindra Thar', () => {
    const thar = VEHICLES.find((v) => v.model === 'Thar')!;
    renderCard(thar);

    expect(screen.getByText('Diesel')).toBeInTheDocument();
    expect(screen.getByText('4 Seats')).toBeInTheDocument();
  });

  it('displays pending fuel indicator without raw N/A or fabricated values for other vehicles', () => {
    const baleno = VEHICLES.find((v) => v.model === 'Baleno')!;
    renderCard(baleno);

    expect(screen.getByText('Petrol / CNG')).toBeInTheDocument();
    expect(screen.queryByText(/^N\/A$/)).not.toBeInTheDocument();
  });

  it('renders correct 24-hour offer price and strikethrough list price', () => {
    const ertiga = VEHICLES[0]; // 3499 offer, 3999 list
    renderCard(ertiga);

    expect(screen.getByLabelText(/offer price: ₹\s?3,499 per 24 hours/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/original list price: ₹\s?3,999/i)).toBeInTheDocument();
    expect(screen.getByText(/price per 24-hour rental/i)).toBeInTheDocument();
    expect(screen.getByText(/12 PM to 12 PM/i)).toBeInTheDocument();
  });

  it('provides accessible direct WhatsApp enquiry action linking to verified phone number', () => {
    const ertiga = VEHICLES[0];
    renderCard(ertiga);

    const whatsappLink = screen.getByRole('link', {
      name: new RegExp(`enquire on whatsapp about renting the ${ertiga.displayName}`, 'i'),
    });
    expect(whatsappLink).toBeInTheDocument();
    expect(whatsappLink).toHaveAttribute('href');
    expect(whatsappLink.getAttribute('href')).toContain('https://wa.me/917387614003');
    expect(whatsappLink).toHaveAttribute('target', '_blank');
    expect(screen.getByTestId('whatsapp-icon-svg')).toBeInTheDocument();
  });

  it('provides details link leading to /cars/:slug', () => {
    const ertiga = VEHICLES[0];
    renderCard(ertiga);

    const detailsLink = screen.getByRole('link', {
      name: new RegExp(`view full details for ${ertiga.displayName}`, 'i'),
    });
    expect(detailsLink).toBeInTheDocument();
    expect(detailsLink).toHaveAttribute('href', `/cars/${ertiga.slug}`);
  });
});

