import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Header } from '../Header/Header';
import { Footer } from '../Footer/Footer';
import styles from './RootLayout.module.css';

export const RootLayout: React.FC = () => {
  const { pathname } = useLocation();

  // Scroll handling
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('scroll') === 'footer' || window.location.hash === '#footer') {
      const footerEl = document.getElementById('footer');
      if (footerEl) {
        footerEl.scrollIntoView({ behavior: 'instant' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className={styles.root}>
      <a href="#main-content" className={styles.skipLink}>
        Skip to main content
      </a>
      <Header />
      <main id="main-content" className={styles.main} tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};
