import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DesignSystemPreview } from './DesignSystemPreview';

describe('Phase 2 DesignSystemPreview Component Studio', () => {
  it('mounts successfully and renders the brand heading and subtitle', () => {
    render(<DesignSystemPreview />);
    const brandTitles = screen.getAllByText(/jai hind car rental/i);
    expect(brandTitles.length).toBeGreaterThan(0);
    expect(screen.getByText(/design system & component studio/i)).toBeInTheDocument();
  });

  it('renders typography, glass levels, buttons, and form controls sections', () => {
    render(<DesignSystemPreview />);
    expect(screen.getByRole('heading', { name: /typography scale/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /three levels of liquid glass/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /button suite/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /precision form controls/i })).toBeInTheDocument();
  });

  it('supports interactive theme switching between dark and light modes', () => {
    render(<DesignSystemPreview />);
    const themeSwitch = screen.getByRole('switch', { name: /toggle theme mode/i });
    expect(themeSwitch).toBeInTheDocument();
    expect(themeSwitch).toHaveAttribute('aria-checked', 'false'); // starts in dark mode

    // Click to toggle to light mode
    fireEvent.click(themeSwitch);
    expect(themeSwitch).toHaveAttribute('aria-checked', 'true');
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');

    // Click again to toggle back to dark mode
    fireEvent.click(themeSwitch);
    expect(themeSwitch).toHaveAttribute('aria-checked', 'false');
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
  });

  it('opens and closes the Level 3 elevated modal demonstration', () => {
    render(<DesignSystemPreview />);
    const openModalBtn = screen.getByRole('button', { name: /inspect modal glass/i });
    fireEvent.click(openModalBtn);

    expect(screen.getByText(/elevated modal demonstration/i)).toBeInTheDocument();

    const closeModalBtn = screen.getByRole('button', { name: /close dialog/i });
    fireEvent.click(closeModalBtn);

    expect(screen.queryByText(/elevated modal demonstration/i)).not.toBeInTheDocument();
  });
});

