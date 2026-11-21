import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AboutPage } from './AboutPage';
import { ThemeProvider } from '../context/ThemeContext';

const renderPage = () => {
  return render(
    <ThemeProvider>
      <MemoryRouter initialEntries={['/about']}>
        <AboutPage />
      </MemoryRouter>
    </ThemeProvider>
  );
};

describe('AboutPage Component', () => {
  it('renders about header and official tagline', () => {
    renderPage();

    expect(screen.getByText('ABOUT OUR SERVICE')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1, name: /Jai Hind Car Rental/i })).toBeInTheDocument();
    expect(screen.getByText(/DRIVE YOUR JOURNEY WITH COMFORT & STYLE/i)).toBeInTheDocument();
  });

  it('renders truthful fleet narrative and Pune coverage', () => {
    renderPage();

    expect(screen.getByText('Our Confirmed 8-Car Fleet')).toBeInTheDocument();
    expect(screen.getByText('Strategic Pune Service Coverage')).toBeInTheDocument();
    expect(screen.getByText('24-Hour Rental Clock')).toBeInTheDocument();
    expect(screen.getByText('Direct Concierge Support')).toBeInTheDocument();
  });

  it('strictly excludes invented statistics, awards, and fake founding year', () => {
    renderPage();
    const pageText = document.body.textContent || '';
    expect(pageText).not.toMatch(/10,000\+\s*happy/i);
    expect(pageText).not.toMatch(/#1\s*rated/i);
    expect(pageText).not.toMatch(/award-winning/i);
    expect(pageText).not.toMatch(/established\s*in\s*19/i);
    expect(pageText).not.toMatch(/since\s*200/i);
  });
});
