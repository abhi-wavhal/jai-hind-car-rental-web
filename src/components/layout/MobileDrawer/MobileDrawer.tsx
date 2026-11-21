import React, { useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom';
import { useTheme } from '../../../context/ThemeContext';
import { Toggle } from '../../ui/Toggle/Toggle';
import styles from './MobileDrawer.module.css';

export interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  navLinks: Array<{ path: string; label: string }>;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
}

export const MobileDrawer: React.FC<MobileDrawerProps> = ({
  isOpen,
  onClose,
  navLinks,
  triggerRef,
}) => {
  const { theme, toggleTheme } = useTheme();
  const drawerRef = useRef<HTMLDivElement>(null);

  // Background Scroll Lock
  useEffect(() => {
    if (isOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [isOpen]);

  // Focus Trapping & Keyboard Navigation
  useEffect(() => {
    if (!isOpen) return;

    const drawer = drawerRef.current;
    if (!drawer) return;

    // Focus the first focusable element inside the drawer
    const focusableElements = drawer.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );

    if (focusableElements.length > 0) {
      focusableElements[0].focus();
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        triggerRef.current?.focus();
        return;
      }

      if (e.key === 'Tab') {
        const first = focusableElements[0];
        const last = focusableElements[focusableElements.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, triggerRef]);

  if (!isOpen) return null;

  return (
    <div
      className={styles.backdrop}
      onClick={onClose}
      data-testid="mobile-drawer-backdrop"
    >
      <div
        ref={drawerRef}
        className={styles.drawer}
        id="mobile-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation Menu"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header with Authentic Typographic Wordmark */}
        <div className={styles.drawerHeader}>
          <div className={styles.brand}>
            <div className={styles.brandText}>
              <span className={styles.brandTitle}>Jai Hind Car Rental</span>
              <span className={styles.brandTagline}>DRIVE YOUR JOURNEY WITH COMFORT &amp; STYLE</span>
            </div>
          </div>
          <button
            type="button"
            className={styles.closeButton}
            onClick={() => {
              onClose();
              triggerRef.current?.focus();
            }}
            aria-label="Close drawer menu"
          >
            <span className="material-symbols-outlined" aria-hidden="true">close</span>
          </button>
        </div>

        {/* Navigation Links */}
        <nav className={styles.nav} aria-label="Mobile Navigation">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`
              }
              onClick={() => {
                onClose();
                triggerRef.current?.focus();
              }}
            >
              <span>{link.label}</span>
              <span className="material-symbols-outlined" style={{ fontSize: '18px' }} aria-hidden="true">
                chevron_right
              </span>
            </NavLink>
          ))}
        </nav>

        {/* Theme Switching Row */}
        <div className={styles.themeRow}>
          <div className={styles.themeLabelGroup}>
            <span className={styles.themeTitle}>Theme Appearance</span>
            <span className={styles.themeSubtitle}>
              {theme === 'dark' ? 'Obsidian & Champagne' : 'Porcelain & Pearl'}
            </span>
          </div>
          <Toggle
            checked={theme === 'light'}
            onChange={toggleTheme}
            aria-label="Toggle Theme Mode"
            leftIcon={<span className="material-symbols-outlined" style={{ fontSize: '16px' }} aria-hidden="true">dark_mode</span>}
            rightIcon={<span className="material-symbols-outlined" style={{ fontSize: '16px' }} aria-hidden="true">light_mode</span>}
          />
        </div>

        {/* WhatsApp Call to Action */}
        <div className={styles.actionContainer}>
          <a
            href="https://wa.me/917387614003"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.ctaButton}
            onClick={onClose}
          >
            <span>Enquire On WhatsApp</span>
            <span className="material-symbols-outlined" style={{ fontSize: '18px' }} aria-hidden="true">
              chat
            </span>
          </a>
          <p className={styles.contactNote}>
            Direct Concierge: +91 7387614003 • Pune, Maharashtra
          </p>
        </div>
      </div>
    </div>
  );
};
