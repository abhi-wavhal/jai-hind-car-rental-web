import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ContactPage } from './ContactPage';
import { ThemeProvider } from '../context/ThemeContext';

const renderPage = () => {
  return render(
    <ThemeProvider>
      <MemoryRouter initialEntries={['/contact']}>
        <ContactPage />
      </MemoryRouter>
    </ThemeProvider>
  );
};

describe('ContactPage Component', () => {
  it('renders contact concierge heading and official contact methods', () => {
    renderPage();

    expect(screen.getByText('PUNE CONCIERGE')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1, name: /Contact Jai Hind Car Rental/i })).toBeInTheDocument();

    // Direct phone link
    const phoneLink = screen.getByTestId('contact-tel-link');
    expect(phoneLink).toHaveAttribute('href', 'tel:+917387614003');

    // WhatsApp link
    const whatsappLink = screen.getByTestId('contact-whatsapp-link');
    expect(whatsappLink).toHaveAttribute('href', 'https://wa.me/917387614003');

    // Email link
    const emailLink = screen.getByTestId('contact-email-link');
    expect(emailLink).toHaveAttribute('href', 'mailto:jaihindcarrentals@gmail.com');

    // Instagram link
    const instaLink = screen.getByTestId('contact-instagram-link');
    expect(instaLink).toHaveAttribute('href', 'https://www.instagram.com/jai_hind_self_drive/');
  });

  it('validates required fields on enquiry form submission', () => {
    renderPage();

    const submitBtn = screen.getByRole('button', { name: /Open Enquiry in WhatsApp/i });
    fireEvent.click(submitBtn);

    expect(screen.getByText('Please enter your name.')).toBeInTheDocument();
    expect(screen.getByText('Please enter your phone number.')).toBeInTheDocument();
  });

  it('generates prefilled WhatsApp URL when valid information is submitted', () => {
    const originalOpen = window.open;
    window.open = vi.fn();

    renderPage();

    const nameInput = screen.getByLabelText(/Your Full Name/i);
    const phoneInput = screen.getByLabelText(/Phone \/ WhatsApp Number/i);
    const notesInput = screen.getByLabelText(/Additional Travel Notes or Delivery Hub/i);

    fireEvent.change(nameInput, { target: { value: 'Rahul Sharma' } });
    fireEvent.change(phoneInput, { target: { value: '9876543210' } });
    fireEvent.change(notesInput, { target: { value: 'Trip to Lonavala this weekend' } });

    const submitBtn = screen.getByRole('button', { name: /Open Enquiry in WhatsApp/i });
    fireEvent.click(submitBtn);

    // Errors should be cleared
    expect(screen.queryByText('Please enter your name.')).not.toBeInTheDocument();
    expect(window.open).toHaveBeenCalledTimes(1);
    const openedUrl = (window.open as unknown as ReturnType<typeof vi.fn>).mock.calls[0][0];
    expect(openedUrl).toContain('https://wa.me/917387614003');
    expect(openedUrl).toContain('Rahul%20Sharma');

    window.open = originalOpen;
  });
});
