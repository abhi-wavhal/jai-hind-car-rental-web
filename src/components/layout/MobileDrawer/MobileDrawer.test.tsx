import { createRef } from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { MobileDrawer } from './MobileDrawer';
import { ThemeProvider } from '../../../context/ThemeContext';

const defaultLinks = [
  { path: '/', label: 'Home' },
  { path: '/explore-cars', label: 'Explore Cars' },
  { path: '/contact', label: 'Contact' },
];

describe('MobileDrawer Component', () => {
  it('does not render when isOpen is false', () => {
    const triggerRef = createRef<HTMLButtonElement>();
    const onClose = vi.fn();

    render(
      <ThemeProvider>
        <MemoryRouter>
          <MobileDrawer
            isOpen={false}
            onClose={onClose}
            navLinks={defaultLinks}
            triggerRef={triggerRef}
          />
        </MemoryRouter>
      </ThemeProvider>
    );

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('renders navigation links and closes on link click', () => {
    const triggerRef = createRef<HTMLButtonElement>();
    const onClose = vi.fn();

    render(
      <ThemeProvider>
        <MemoryRouter>
          <MobileDrawer
            isOpen={true}
            onClose={onClose}
            navLinks={defaultLinks}
            triggerRef={triggerRef}
          />
        </MemoryRouter>
      </ThemeProvider>
    );

    expect(screen.getByRole('dialog')).toBeInTheDocument();
    const homeLink = screen.getByRole('link', { name: 'Home' });
    expect(homeLink).toBeInTheDocument();

    fireEvent.click(homeLink);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('closes on Escape key press and locks body scroll', () => {
    const triggerRef = createRef<HTMLButtonElement>();
    const onClose = vi.fn();

    const { unmount } = render(
      <ThemeProvider>
        <MemoryRouter>
          <MobileDrawer
            isOpen={true}
            onClose={onClose}
            navLinks={defaultLinks}
            triggerRef={triggerRef}
          />
        </MemoryRouter>
      </ThemeProvider>
    );

    expect(document.body.style.overflow).toBe('hidden');

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(onClose).toHaveBeenCalled();

    unmount();
    expect(document.body.style.overflow).not.toBe('hidden');
  });
});
