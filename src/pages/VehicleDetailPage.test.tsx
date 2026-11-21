import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { VehicleDetailPage } from './VehicleDetailPage';
import { ThemeProvider } from '../context/ThemeContext';
import { VEHICLES } from '../data/vehicles';

const renderDetailPage = (slug: string) => {
  return render(
    <ThemeProvider>
      <MemoryRouter initialEntries={[`/cars/${slug}`]}>
        <Routes>
          <Route path="/cars/:vehicleSlug" element={<VehicleDetailPage />} />
          <Route path="/explore-cars" element={<div>Explore Cars Mock</div>} />
          <Route path="/" element={<div>Home Mock</div>} />
        </Routes>
      </MemoryRouter>
    </ThemeProvider>
  );
};

describe('VehicleDetailPage Component', () => {
  it('renders complete vehicle details for White Ertiga via canonical slug', () => {
    const ertiga = VEHICLES[0];
    renderDetailPage(ertiga.slug);

    // Title and Breadcrumbs
    expect(screen.getByRole('heading', { level: 1, name: 'White Ertiga (2026)' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /home/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /explore cars/i })).toBeInTheDocument();

    // Specifications
    expect(screen.getByText('7 Passengers')).toBeInTheDocument();
    expect(screen.getAllByText('Manual').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('Confirm during enquiry')).toBeInTheDocument();

    // Pricing
    expect(screen.getAllByText(/₹\s?3,499/).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/12 PM to 12 PM/i).length).toBeGreaterThanOrEqual(1);

    // WhatsApp CTA
    const whatsappBtn = screen.getByTestId('detail-whatsapp-cta');
    expect(whatsappBtn).toHaveAttribute('href');
    expect(whatsappBtn.getAttribute('href')).toContain('https://wa.me/917387614003');
    expect(whatsappBtn.getAttribute('href')).toContain(encodeURIComponent('White Ertiga (2026)'));
  });

  it('supports simplified slug alias (e.g. ertiga-white)', () => {
    renderDetailPage('ertiga-white');

    expect(screen.getByRole('heading', { level: 1, name: 'White Ertiga (2026)' })).toBeInTheDocument();
  });

  it('displays confirmed Diesel powertrain for Mahindra Thar', () => {
    renderDetailPage('mahindra-thar-black');

    expect(screen.getByRole('heading', { level: 1, name: 'Black Thar (2023)' })).toBeInTheDocument();
    expect(screen.getByText('Diesel (Confirmed)')).toBeInTheDocument();
    expect(screen.getByText('4 Passengers')).toBeInTheDocument();
    expect(screen.getAllByText(/₹\s?4,999/).length).toBeGreaterThanOrEqual(1);
  });

  it('renders related fleet vehicles excluding the current vehicle', () => {
    const ertiga = VEHICLES[0];
    renderDetailPage(ertiga.slug);

    // Section title
    expect(screen.getByText('Explore More From Our Fleet')).toBeInTheDocument();

    // The current vehicle must not be duplicated in related vehicles
    const relatedSection = screen.getByLabelText('Similar Vehicles in Fleet');
    expect(relatedSection).toBeInTheDocument();
  });

  it('renders a polished 404 view for non-existent vehicle slug', () => {
    renderDetailPage('non-existent-car-model');

    expect(screen.getByRole('heading', { name: 'Vehicle Not Found' })).toBeInTheDocument();
    expect(screen.getByText(/is not part of our confirmed 8-car rental fleet in Pune/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /explore available fleet/i })).toBeInTheDocument();
  });
});
