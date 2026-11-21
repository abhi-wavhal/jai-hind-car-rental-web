import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { FaqsPage } from './FaqsPage';
import { ThemeProvider } from '../context/ThemeContext';

const renderPage = () => {
  return render(
    <ThemeProvider>
      <MemoryRouter initialEntries={['/faqs']}>
        <FaqsPage />
      </MemoryRouter>
    </ThemeProvider>
  );
};

describe('FaqsPage Component', () => {
  it('renders FAQs header and category filter buttons', () => {
    renderPage();

    expect(screen.getByText('HELP & SUPPORT')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1, name: /Frequently Asked Questions/i })).toBeInTheDocument();

    expect(screen.getByRole('tab', { name: /All Questions/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /Vehicles & Fleet/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /24-Hr Pricing/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /Enquiries & WhatsApp/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /Pune Service Hubs/i })).toBeInTheDocument();
  });

  it('filters questions by category when filter button is clicked', () => {
    renderPage();

    const pricingFilter = screen.getByRole('tab', { name: /24-Hr Pricing/i });
    fireEvent.click(pricingFilter);

    // Should show pricing questions
    expect(screen.getByText(/How is the 24-hour rental period calculated\?/i)).toBeInTheDocument();
  });

  it('first question is open by default and can be toggled', () => {
    renderPage();

    // The first item (v-1) is open initially
    expect(screen.getByText(/We offer eight confirmed top-model manual vehicles/i)).toBeInTheDocument();

    const firstQuestion = screen.getByText('What vehicles are available in your Pune self-drive fleet?');
    const button = firstQuestion.closest('button');
    expect(button).toBeInTheDocument();

    // Click to collapse
    if (button) fireEvent.click(button);
    expect(screen.queryByText(/We offer eight confirmed top-model manual vehicles/i)).not.toBeInTheDocument();

    // Click again to reopen
    if (button) fireEvent.click(button);
    expect(screen.getByText(/We offer eight confirmed top-model manual vehicles/i)).toBeInTheDocument();
  });
});
