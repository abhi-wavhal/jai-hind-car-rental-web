import React, { useState } from 'react';
import styles from './VehicleImage.module.css';

export interface VehicleImageProps {
  /** Source URL of the vehicle photograph or vector placeholder */
  src: string;
  /** Accessible alternative description */
  alt: string;
  /** Optional custom CSS class */
  className?: string;
  /** Indicates whether the visual is a placeholder pending owner photography */
  isPlaceholder?: boolean;
  /** High-priority loading for hero / top-of-grid cards */
  priority?: boolean;
}

export const VehicleImage: React.FC<VehicleImageProps> = ({
  src,
  alt,
  className = '',
  isPlaceholder = false,
  priority = false,
}) => {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const handleLoad = () => {
    setIsLoading(false);
  };

  const handleError = () => {
    setIsLoading(false);
    setHasError(true);
  };

  return (
    <div className={`${styles.wrapper} ${className}`} role="img" aria-label={alt}>
      {/* Loading Skeleton */}
      {isLoading && <div className={styles.skeleton} aria-hidden="true" />}

      {/* Main Image */}
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={handleLoad}
          onError={handleError}
          className={`${styles.image} ${isLoading ? styles.hidden : styles.visible}`}
        />
      ) : (
        /* Fallback Visual if asset fails to load */
        <div className={styles.fallback} aria-hidden="true">
          <span className="material-symbols-outlined" style={{ fontSize: '3rem' }}>
            directions_car
          </span>
          <span className={styles.fallbackText}>Vehicle photo temporarily unavailable</span>
        </div>
      )}

      {/* Representative Vehicle Notice Badge */}
      {isPlaceholder && (
        <div
          className={styles.noticeBadge}
          title="Representative vehicle image. Actual rental vehicle may differ."
        >
          <span className={styles.noticeDot} aria-hidden="true" />
          <span>Representative vehicle image. Actual rental vehicle may differ.</span>
        </div>
      )}

      {/* Subtle Specular Vignette Overlay */}
      <div className={styles.vignette} aria-hidden="true" />
    </div>
  );
};

