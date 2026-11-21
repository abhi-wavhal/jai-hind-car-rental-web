import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { PrivacyPolicyPage } from './PrivacyPolicyPage';
import { ThemeProvider } from '../context/ThemeContext';

const renderPage = () => {
  return render(
    <ThemeProvider>
      <MemoryRouter initialEntries={['/privacy-policy']}>
        <PrivacyPolicyPage />
      </MemoryRouter>
    </ThemeProvider>
  );
};

describe('PrivacyPolicyPage Component', () => {
  it('renders privacy policy heading and client-side architecture notice', () => {
    renderPage();

    expect(screen.getByText('DATA DISCLOSURE & TRANSPARENCY')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1, name: /Privacy Policy/i })).toBeInTheDocument();
    expect(screen.getByText(/Client-Side Concierge Architecture:/i)).toBeInTheDocument();
  });

  it('contains disclosures on zero tracking cookies and in-person verification', () => {
    renderPage();

    expect(screen.getByText(/2\. Browser Storage & Cookies/i)).toBeInTheDocument();
    expect(screen.getByText(/3\. In-Person Identity Verification \(No Document Uploads\)/i)).toBeInTheDocument();
    expect(screen.getByText(/4\. Third-Party External Links/i)).toBeInTheDocument();
  });
});
