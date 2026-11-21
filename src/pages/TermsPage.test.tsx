import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { TermsPage } from './TermsPage';
import { ThemeProvider } from '../context/ThemeContext';

const renderPage = () => {
  return render(
    <ThemeProvider>
      <MemoryRouter initialEntries={['/terms-and-conditions']}>
        <TermsPage />
      </MemoryRouter>
    </ThemeProvider>
  );
};

describe('TermsPage Component', () => {
  it('renders terms heading and staging transparency notice', () => {
    renderPage();

    expect(screen.getByText('RENTAL POLICIES & TERMS')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1, name: /Terms & Conditions/i })).toBeInTheDocument();
    expect(screen.getByText(/Operational Staging Notice:/i)).toBeInTheDocument();
  });

  it('contains core self-drive terms covering 24-hr clock, manual fleet, and security deposit', () => {
    renderPage();

    expect(screen.getByText(/1\. The 24-Hour Rental Clock \(12 PM to 12 PM\)/i)).toBeInTheDocument();
    expect(screen.getByText(/2\. Driver Eligibility & Verification Requirements/i)).toBeInTheDocument();
    expect(screen.getByText(/3\. Top-Model Manual Fleet Specifications/i)).toBeInTheDocument();
    expect(screen.getByText(/4\. Security Deposit & Vehicle Return/i)).toBeInTheDocument();
    expect(screen.getByText(/5\. Pune Delivery & Pickup Coverage/i)).toBeInTheDocument();
  });
});
