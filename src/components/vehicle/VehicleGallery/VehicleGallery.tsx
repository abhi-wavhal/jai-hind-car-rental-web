import React, { useState, useRef, useCallback, useMemo } from 'react';
import { Vehicle } from '../../../types/vehicle';
import { Badge } from '../../ui/Badge/Badge';
import { VehicleLightbox } from '../VehicleLightbox/VehicleLightbox';
import styles from './VehicleGallery.module.css';

export interface VehicleGalleryProps {
  vehicle: Vehicle;
  priority?: boolean;
  className?: string;
}

export const VehicleGallery: React.FC<VehicleGalleryProps> = ({
  vehicle,
  priority = false,
  className = '',
}) => {
  const rawGallery = useMemo(() => {
    return vehicle.images.gallery && vehicle.images.gallery.length > 0
      ? vehicle.images.gallery
      : [
          {
            id: `${vehicle.id}-01`,
            src: vehicle.images.primary,
            thumbnailSrc: vehicle.images.primary,
            alt: vehicle.images.alt,
            angle: 'front-three-quarter' as const,
            angleLabel: 'Main View',
            order: 1,
            isPrimary: true,
          },
        ];
  }, [vehicle]);

  const [failedPhotoIds, setFailedPhotoIds] = useState<Set<string>>(new Set());
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  // Available photos excluding any that failed to load
  const availablePhotos = useMemo(() => {
    return rawGallery.filter((photo) => !failedPhotoIds.has(photo.id));
  }, [rawGallery, failedPhotoIds]);

  const safeIndex = availablePhotos.length > 0
    ? Math.min(Math.max(0, currentIndex), availablePhotos.length - 1)
    : 0;

  const currentPhoto = availablePhotos[safeIndex];

  const handleImageError = useCallback((photoId: string) => {
    setFailedPhotoIds((prev) => {
      if (prev.has(photoId)) return prev;
      const next = new Set(prev);
      next.add(photoId);
      return next;
    });
  }, []);

  // Touch gesture swipe handlers
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const handlePrev = useCallback((e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (availablePhotos.length <= 1) return;
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : availablePhotos.length - 1));
  }, [availablePhotos.length]);

  const handleNext = useCallback((e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (availablePhotos.length <= 1) return;
    setCurrentIndex((prev) => (prev < availablePhotos.length - 1 ? prev + 1 : 0));
  }, [availablePhotos.length]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
    touchEndX.current = null;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current || availablePhotos.length <= 1) return;
    const distance = touchStartX.current - touchEndX.current;
    const minSwipeDistance = 40;

    if (distance > minSwipeDistance) {
      handleNext();
    } else if (distance < -minSwipeDistance) {
      handlePrev();
    }
  };

  const hasPhotos = availablePhotos.length > 0 && !!currentPhoto;

  return (
    <>
      <div
        className={`${styles.galleryContainer} ${className}`}
        data-testid={`vehicle-gallery-${vehicle.id}`}
      >
        <div
          className={styles.viewport}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          data-testid="gallery-viewport"
        >
          {/* Category Badge overlay */}
          <div className={styles.badgeOverlay}>
            <Badge variant="gold">{vehicle.category}</Badge>
          </div>

          {/* "View All Photos" Lightbox Trigger (Only when photos exist) */}
          {hasPhotos && (
            <button
              type="button"
              className={styles.viewAllButton}
              onClick={() => setIsLightboxOpen(true)}
              aria-label={`Open photo gallery viewer for ${vehicle.displayName} (${availablePhotos.length} photos)`}
              data-testid="view-all-photos-btn"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="15 3 21 3 21 9" />
                <polyline points="9 21 3 21 3 15" />
                <line x1="21" y1="3" x2="14" y2="10" />
                <line x1="3" y1="21" x2="10" y2="14" />
              </svg>
              <span>{availablePhotos.length} Photos</span>
            </button>
          )}

          {/* Navigation Arrows */}
          {availablePhotos.length > 1 && (
            <>
              <button
                type="button"
                className={`${styles.navArrow} ${styles.arrowPrev}`}
                onClick={handlePrev}
                aria-label={`Previous photo of ${vehicle.displayName}`}
                data-testid="gallery-prev-btn"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>

              <button
                type="button"
                className={`${styles.navArrow} ${styles.arrowNext}`}
                onClick={handleNext}
                aria-label={`Next photo of ${vehicle.displayName}`}
                data-testid="gallery-next-btn"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
            </>
          )}

          {/* Active Photo or Graceful Theme-Aware Fallback */}
          {hasPhotos ? (
            <div
              className={styles.imageWrapper}
              onClick={() => setIsLightboxOpen(true)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setIsLightboxOpen(true);
                }
              }}
              aria-label={`View photo larger: ${currentPhoto.angleLabel}`}
              style={{ cursor: 'pointer' }}
            >
              <img
                src={currentPhoto.src}
                alt={currentPhoto.alt || `${vehicle.displayName} — ${currentPhoto.angleLabel}`}
                className={styles.image}
                loading={priority ? 'eager' : 'lazy'}
                decoding={priority ? 'sync' : 'async'}
                onError={() => handleImageError(currentPhoto.id)}
                data-testid="gallery-main-image"
              />
            </div>
          ) : (
            <div
              className={styles.fallbackContainer}
              data-testid="gallery-fallback-unavailable"
              role="img"
              aria-label="Vehicle photo temporarily unavailable"
            >
              <div className={styles.fallbackIconCircle} aria-hidden="true">
                <span className="material-symbols-outlined" style={{ fontSize: '2.5rem' }}>
                  directions_car
                </span>
              </div>
              <p className={styles.fallbackTitle}>Vehicle photo temporarily unavailable</p>
              <p className={styles.fallbackSubtitle}>
                Confirmed specifications and pricing are detailed below.
              </p>
            </div>
          )}

          {/* Meta overlay: Angle & Counter (Only when photos exist) */}
          {hasPhotos && (
            <div className={styles.metaOverlay}>
              <span className={styles.angleBadge} data-testid="gallery-angle-badge">
                {currentPhoto.angleLabel}
              </span>
              <span className={styles.counterBadge} data-testid="gallery-counter-badge">
                {safeIndex + 1} / {availablePhotos.length}
              </span>
            </div>
          )}

          {/* Representative Vehicle Notice Badge */}
          {vehicle.images.isPlaceholder && (
            <div
              className={styles.noticeBadge}
              title="Representative vehicle image. Actual rental vehicle may differ."
              data-testid="representative-notice-badge"
            >
              <span className={styles.noticeDot} aria-hidden="true" />
              <span>Representative vehicle image. Actual rental vehicle may differ.</span>
            </div>
          )}
        </div>

        {/* Thumbnail / Indicator Dot Strip */}
        {availablePhotos.length > 1 && (
          <div
            className={styles.dotStrip}
            role="tablist"
            aria-label={`${vehicle.displayName} photo angles`}
            data-testid="gallery-dot-strip"
          >
            {availablePhotos.map((photo, index) => {
              const isActive = index === safeIndex;
              return (
                <button
                  key={photo.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Select photo ${index + 1}: ${photo.angleLabel}`}
                  className={`${styles.dotButton} ${isActive ? styles.dotActive : ''}`}
                  onClick={() => setCurrentIndex(index)}
                  data-testid={`gallery-dot-${index}`}
                />
              );
            })}
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {hasPhotos && (
        <VehicleLightbox
          isOpen={isLightboxOpen}
          onClose={() => setIsLightboxOpen(false)}
          vehicle={vehicle}
          initialIndex={safeIndex}
          photos={availablePhotos}
        />
      )}
    </>
  );
};
