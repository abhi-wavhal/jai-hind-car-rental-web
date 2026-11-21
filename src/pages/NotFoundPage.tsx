import React from 'react';
import { Link } from 'react-router-dom';
import { GlassPanel } from '../components/ui/GlassPanel/GlassPanel';
import { Badge } from '../components/ui/Badge/Badge';
import { Button } from '../components/ui/Button/Button';
import styles from './PagePlaceholder.module.css';

export const NotFoundPage: React.FC = () => {
  return (
    <div className={styles.pageContainer}>
      <GlassPanel level={2} className={styles.card}>
        <div className={styles.iconCircle}>
          <span className="material-symbols-outlined" style={{ fontSize: '32px' }}>
            error_outline
          </span>
        </div>
        <div className={styles.badgeCluster}>
          <Badge variant="subtle">404 ERROR</Badge>
        </div>
        <h1 className={styles.title}>Page Not Found</h1>
        <p className={styles.subtitle}>
          The page or vehicle you are looking for does not exist or has been relocated.
          Please return to our homepage or explore our car rental fleet.
        </p>
        <div className={styles.actions}>
          <Link to="/" className={styles.linkButton}>
            <Button variant="primary" size="md">Return to Home</Button>
          </Link>
          <Link to="/explore-cars" className={styles.linkButton}>
            <Button variant="secondary" size="md">Explore Fleet</Button>
          </Link>
        </div>
      </GlassPanel>
    </div>
  );
};
