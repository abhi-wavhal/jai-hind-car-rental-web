import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { BrowserRouter } from 'react-router-dom';
import { ExploreCarsPage } from './ExploreCarsPage';

const renderExploreCarsPage = () => {
  return render(
    <BrowserRouter>
      <ExploreCarsPage />
    </BrowserRouter>
  );
};

describe('ExploreCarsPage Production Route (/explore-cars)', () => {
  it('renders the complete vehicle catalogue with 8 confirmed vehicles initially', () => {
    renderExploreCarsPage();

    // Check Header & Breadcrumb
    expect(screen.getByText(/pune self-drive fleet/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /discover your perfect drive/i })).toBeInTheDocument();
    expect(screen.getByText(/showing:/i)).toBeInTheDocument();
    expect(screen.getByText(/8 of 8 vehicles/i)).toBeInTheDocument();

    // Check that 8 vehicle cards are rendered
    const cards = screen.getAllByRole('article');
    expect(cards).toHaveLength(8);

    // Verify key vehicle names
    expect(screen.getAllByText(/ertiga/i).length).toBeGreaterThanOrEqual(2);
    expect(screen.getAllByText(/baleno/i).length).toBeGreaterThanOrEqual(2);
    expect(screen.getAllByText(/fronx/i).length).toBeGreaterThanOrEqual(2);
    expect(screen.getAllByText(/thar/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/swift/i).length).toBeGreaterThanOrEqual(1);
  });

  it('provides category filters for All Fleet, 7-Seater MPVs, Hatchbacks, and SUVs, and strictly excludes Sedans', () => {
    renderExploreCarsPage();

    // Check category buttons
    expect(screen.getByRole('button', { name: /all fleet \(8\)/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /7-seater mpvs \(2\)/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /hatchbacks \(3\)/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /suvs \(3\)/i })).toBeInTheDocument();

    // Assert NO Sedan filter exists
    expect(screen.queryByRole('button', { name: /sedan/i })).not.toBeInTheDocument();
  });

  it('filters vehicles when category buttons are clicked', () => {
    renderExploreCarsPage();

    // Click MPV filter
    fireEvent.click(screen.getByRole('button', { name: /7-seater mpvs/i }));
    expect(screen.getByText(/2 of 8 vehicles/i)).toBeInTheDocument();
    expect(screen.getAllByRole('article')).toHaveLength(2);

    // Click Hatchback filter
    fireEvent.click(screen.getByRole('button', { name: /hatchbacks/i }));
    expect(screen.getByText(/3 of 8 vehicles/i)).toBeInTheDocument();
    expect(screen.getAllByRole('article')).toHaveLength(3);

    // Click SUV filter
    fireEvent.click(screen.getByRole('button', { name: /suvs/i }));
    expect(screen.getByText(/3 of 8 vehicles/i)).toBeInTheDocument();
    expect(screen.getAllByRole('article')).toHaveLength(3);

    // Return to All Fleet
    fireEvent.click(screen.getByRole('button', { name: /all fleet/i }));
    expect(screen.getByText(/8 of 8 vehicles/i)).toBeInTheDocument();
    expect(screen.getAllByRole('article')).toHaveLength(8);
  });

  it('filters vehicles by seating capacity dropdown', () => {
    renderExploreCarsPage();

    const seatingSelect = screen.getByLabelText(/filter by seating capacity/i);

    // Select 4 seats (Thar only)
    fireEvent.change(seatingSelect, { target: { value: '4' } });
    expect(screen.getByText(/1 of 8 vehicles/i)).toBeInTheDocument();
    expect(screen.getAllByRole('article')).toHaveLength(1);
    expect(screen.getByText(/mahindra thar/i)).toBeInTheDocument();

    // Select 7 seats (Ertiga only)
    fireEvent.change(seatingSelect, { target: { value: '7' } });
    expect(screen.getByText(/2 of 8 vehicles/i)).toBeInTheDocument();
    expect(screen.getAllByRole('article')).toHaveLength(2);
  });

  it('filters vehicles via live search input', () => {
    renderExploreCarsPage();

    const searchInput = screen.getByLabelText(/search vehicles by brand, model, or color/i);

    // Search for Thar
    fireEvent.change(searchInput, { target: { value: 'thar' } });
    expect(screen.getByText(/1 of 8 vehicles/i)).toBeInTheDocument();
    expect(screen.getAllByRole('article')).toHaveLength(1);

    // Search for White cars (White Ertiga, White Baleno, White Fronx)
    fireEvent.change(searchInput, { target: { value: 'white' } });
    expect(screen.getByText(/3 of 8 vehicles/i)).toBeInTheDocument();
    expect(screen.getAllByRole('article')).toHaveLength(3);
  });

  it('sorts vehicles by price ascending and descending', () => {
    renderExploreCarsPage();

    const sortSelect = screen.getByLabelText(/sort vehicles by price/i);

    // Sort: Price Low to High (Swift: ₹2,199 should be first)
    fireEvent.change(sortSelect, { target: { value: 'price-asc' } });
    const cardsAsc = screen.getAllByRole('article');
    expect(cardsAsc[0]).toHaveTextContent(/swift/i);
    expect(cardsAsc[cardsAsc.length - 1]).toHaveTextContent(/thar/i);

    // Sort: Price High to Low (Thar: ₹4,999 should be first)
    fireEvent.change(sortSelect, { target: { value: 'price-desc' } });
    const cardsDesc = screen.getAllByRole('article');
    expect(cardsDesc[0]).toHaveTextContent(/thar/i);
  });

  it('displays an empty state when search finds no matches and resets properly', () => {
    renderExploreCarsPage();

    const searchInput = screen.getByLabelText(/search vehicles by brand, model, or color/i);
    fireEvent.change(searchInput, { target: { value: 'NonExistentCarQuery999' } });

    expect(screen.getByRole('heading', { name: /no matching vehicles found/i })).toBeInTheDocument();
    expect(screen.queryAllByRole('article')).toHaveLength(0);

    // Click Reset All Filters button
    const resetBtn = screen.getByRole('button', { name: /reset all filters/i });
    fireEvent.click(resetBtn);

    // Catalogue should be restored to 8 vehicles
    expect(screen.getByText(/8 of 8 vehicles/i)).toBeInTheDocument();
    expect(screen.getAllByRole('article')).toHaveLength(8);
  });

  it('renders the bottom rental standard callout policies', () => {
    renderExploreCarsPage();

    expect(screen.getByRole('heading', { name: /the jai hind rental standard/i })).toBeInTheDocument();
    expect(screen.getByText(/24-hour rental clock/i)).toBeInTheDocument();
    expect(screen.getByText(/instant deposit refund/i)).toBeInTheDocument();
    expect(screen.getByText(/6 pune service hubs/i)).toBeInTheDocument();
    expect(screen.getByText(/top-trim manual fleet/i)).toBeInTheDocument();
  });
});
