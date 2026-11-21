import React, { useState, useEffect, useRef } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useTheme } from '../../../context/ThemeContext';
import { MobileDrawer } from '../MobileDrawer/MobileDrawer';
import { NAV_LINKS } from './navLinks';
import styles from './Header.module.css';

export const Header: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(() => {
    if (typeof window !== 'undefined') {
      return new URLSearchParams(window.location.search).get('scrolled') === 'true';
    }
    return false;
  });
  const [isMobileOpen, setIsMobileOpen] = useState(() => {
    if (typeof window !== 'undefined') {
      return new URLSearchParams(window.location.search).get('drawer') === 'open';
    }
    return false;
  });
  const hamburgerRef = useRef<HTMLButtonElement>(null);

  // Optimized 60fps scroll listener using requestAnimationFrame and state guard
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrolled = window.scrollY > 20;
          setIsScrolled((prev) => (prev !== scrolled ? scrolled : prev));
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
        <div className={styles.dock}>
          {/* Authentic Brand Text Wordmark (No invented symbols) */}
          <Link to="/" className={styles.brand} aria-label="Jai Hind Car Rental Home">
            <div className={styles.brandText}>
              <span className={styles.brandTitle}>Jai Hind Car Rental</span>
              <span className={styles.brandTagline}>DRIVE YOUR JOURNEY WITH COMFORT &amp; STYLE</span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className={styles.desktopNav} aria-label="Main Navigation">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `${styles.navItem} ${isActive ? styles.navItemActive : ''}`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Right Action Cluster */}
          <div className={styles.actions}>
            {/* Theme Toggle Button */}
            <button
              type="button"
              className={styles.themeButton}
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              title={`Switch to ${theme === 'dark' ? 'Porcelain & Pearl' : 'Obsidian & Champagne'} theme`}
              data-testid="theme-toggle-btn"
            >
              <span className={`material-symbols-outlined ${styles.themeIcon}`} aria-hidden="true">
                {theme === 'dark' ? 'light_mode' : 'dark_mode'}
              </span>
            </button>

            {/* Desktop WhatsApp Enquiry CTA */}
            <a
              href="https://wa.me/917387614003"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.desktopCtaLink}
            >
              Enquire Now
            </a>

            {/* Mobile Hamburger Button with Animated Morphing Bars */}
            <button
              ref={hamburgerRef}
              type="button"
              className={`${styles.hamburger} ${isMobileOpen ? styles.hamburgerActive : ''}`}
              onClick={() => setIsMobileOpen((prev) => !prev)}
              aria-expanded={isMobileOpen}
              aria-controls="mobile-drawer"
              aria-label={isMobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              <span className={styles.hamburgerBar} />
              <span className={styles.hamburgerBar} />
              <span className={styles.hamburgerBar} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Drawer */}
      <MobileDrawer
        isOpen={isMobileOpen}
        onClose={() => setIsMobileOpen(false)}
        navLinks={NAV_LINKS}
        triggerRef={hamburgerRef}
      />
    </>
  );
};
