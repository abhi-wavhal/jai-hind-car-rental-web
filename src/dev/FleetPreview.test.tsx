import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import App from '../app/App';
import { createTestRouter } from '../routes/routes';

describe('FleetPreview Development Route (/__fleet-preview)', () => {
  it('renders the Fleet Catalogue Development Preview with all 8 vehicles', () => {
    const router = createTestRouter(['/__fleet-preview']);
    render(<App router={router} />);

    // Header & Badge checks using accessible role query
    expect(
      screen.getByRole('heading', { name: /fleet catalogue development preview/i })
    ).toBeInTheDocument();
    expect(screen.getByText(/confirmed fleet inventory • 8 cars/i)).toBeInTheDocument();

    // Verify all 8 vehicle cards are rendered
    const whatsappButtons = screen.getAllByRole('link', {
      name: /enquire on whatsapp/i,
    });
    expect(whatsappButtons).toHaveLength(8);
  });

  it('filters vehicles by category when category pill is clicked', () => {
    const router = createTestRouter(['/__fleet-preview']);
    render(<App router={router} />);

    // Click on 7-Seater MPVs filter
    const mpvFilter = screen.getByRole('button', { name: /7-seater mpvs/i });
    fireEvent.click(mpvFilter);

    // Should now show 2 Ertigas
    const displayCount = screen.getByText(/showing/i).closest('div');
    expect(displayCount?.textContent).toMatch(/Showing\s*2\s*of\s*8\s*vehicles/i);

    // Click on Mahindra Thar filter
    const tharFilter = screen.getByRole('button', { name: /mahindra thar/i });
    fireEvent.click(tharFilter);

    // Should show 1 Thar
    expect(displayCount?.textContent).toMatch(/Showing\s*1\s*of\s*8\s*vehicles/i);
    expect(screen.getByRole('heading', { name: 'Mahindra Thar' })).toBeInTheDocument();

    // Click back to All Fleet
    const allFilter = screen.getByRole('button', { name: /all fleet/i });
    fireEvent.click(allFilter);
    expect(displayCount?.textContent).toMatch(/Showing\s*8\s*of\s*8\s*vehicles/i);
  });

  it('allows interactive theme switching between dark and light modes', () => {
    const router = createTestRouter(['/__fleet-preview']);
    render(<App router={router} />);

    const themeToggle = screen.getByRole('button', { name: /light theme/i });
    expect(themeToggle).toBeInTheDocument();

    // Click to switch to light mode
    fireEvent.click(themeToggle);
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');

    // Click to switch back to dark mode
    const darkToggle = screen.getByRole('button', { name: /dark theme/i });
    fireEvent.click(darkToggle);
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
  });
});
