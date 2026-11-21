import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';
import { createTestRouter } from '../routes/routes';

describe('Jai Hind Car Rental — Phase 3 Global Shell & Routing', () => {
  it('renders the complete website shell: skip link, header, home content, and footer', () => {
    const router = createTestRouter(['/']);
    render(<App router={router} />);

    // Accessible skip link
    expect(screen.getByRole('link', { name: /skip to main content/i })).toBeInTheDocument();

    // Header & Footer branding
    const brandLinks = screen.getAllByRole('link', { name: /jai hind car rental home/i });
    expect(brandLinks.length).toBeGreaterThanOrEqual(1);
    expect(document.querySelector('nav[aria-label="Main Navigation"]')).toBeInTheDocument();

    // Home page content
    expect(
      screen.getByRole('heading', { name: /drive your journey with comfort & style/i })
    ).toBeInTheDocument();
    expect(screen.getByText(/pune's premier self-drive fleet/i)).toBeInTheDocument();

    // Footer
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    expect(screen.getAllByText(/pune service areas/i).length).toBeGreaterThanOrEqual(1);
  });

  it('navigates to Explore Cars page when hero fleet button is clicked', () => {
    const router = createTestRouter(['/']);
    render(<App router={router} />);

    const exploreLink = screen.getByRole('link', { name: /explore our fleet/i });
    fireEvent.click(exploreLink);

    expect(
      screen.getByRole('heading', { name: /discover your perfect drive/i })
    ).toBeInTheDocument();
    expect(screen.getByText(/pune self-drive fleet/i)).toBeInTheDocument();
    expect(screen.getAllByRole('article').length).toBe(8);
  });

  it('renders 404 Page Not Found for invalid routes', () => {
    const router = createTestRouter(['/non-existent-route-12345']);
    render(<App router={router} />);

    expect(screen.getByRole('heading', { name: /page not found/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /return to home/i })).toBeInTheDocument();
  });

  it('switches between Obsidian & Champagne and Porcelain & Pearl themes via header toggle', () => {
    const router = createTestRouter(['/']);
    render(<App router={router} />);

    const themeToggle = screen.getByRole('button', { name: /switch to light mode/i });
    expect(themeToggle).toBeInTheDocument();

    // Click to switch to light mode
    fireEvent.click(themeToggle);
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');

    // Click to switch back to dark mode
    fireEvent.click(screen.getByRole('button', { name: /switch to dark mode/i }));
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
  });

  it('renders development-only design system preview under /__design-system in DEV mode', () => {
    const router = createTestRouter(['/__design-system']);
    render(<App router={router} />);

    expect(screen.getByText(/design system & component studio/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /typography scale/i })).toBeInTheDocument();
  });
});
