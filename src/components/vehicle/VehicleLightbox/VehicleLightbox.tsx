import React, { useEffect, useRef, useState, useCallback, useMemo } from 'react';
import { Vehicle, VehicleGalleryItem } from '../../../types/vehicle';
import styles from './VehicleLightbox.module.css';

export interface VehicleLightboxProps {
  isOpen: boolean;
  onClose: () => void;
  vehicle: Vehicle;
  initialIndex?: number;
  photos?: VehicleGalleryItem[];
}

export const VehicleLightbox: React.FC<VehicleLightboxProps> = ({
  isOpen,
  onClose,
  vehicle,
  initialIndex = 0,
  photos,
}) => {
  const baseGallery = useMemo(() => {
    return photos && photos.length > 0
      ? photos
      : vehicle.images.gallery && vehicle.images.gallery.length > 0
      ? vehicle.images.gallery
      : [
          {
            id: `${vehicle.id}-fallback`,
            src: vehicle.images.primary,
            thumbnailSrc: vehicle.images.primary,
            alt: vehicle.images.alt,
            angle: 'front-three-quarter' as const,
            angleLabel: 'Main View',
            order: 1,
            isPrimary: true,
          },
        ];
  }, [photos, vehicle]);

  const [failedPhotoIds, setFailedPhotoIds] = useState<Set<string>>(new Set());
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const modalRef = useRef<HTMLDivElement>(null);
  const previouslyFocusedElement = useRef<HTMLElement | null>(null);

  // Filter available photos
  const availablePhotos = useMemo(() => {
    return baseGallery.filter((p) => !failedPhotoIds.has(p.id));
  }, [baseGallery, failedPhotoIds]);

  const handleImageError = useCallback((photoId: string) => {
    setFailedPhotoIds((prev) => {
      if (prev.has(photoId)) return prev;
      const next = new Set(prev);
      next.add(photoId);
      return next;
    });
  }, []);

  // Touch swipe states
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  // Sync initialIndex when opening
  useEffect(() => {
    if (isOpen) {
      setCurrentIndex(Math.min(Math.max(0, initialIndex), Math.max(0, availablePhotos.length - 1)));
    }
  }, [isOpen, initialIndex, availablePhotos.length]);

  const handlePrev = useCallback(() => {
    if (availablePhotos.length <= 1) return;
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : availablePhotos.length - 1));
  }, [availablePhotos.length]);

  const handleNext = useCallback(() => {
    if (availablePhotos.length <= 1) return;
    setCurrentIndex((prev) => (prev < availablePhotos.length - 1 ? prev + 1 : 0));
  }, [availablePhotos.length]);

  // Keyboard navigation & body scroll lock
  useEffect(() => {
    if (!isOpen) return;

    previouslyFocusedElement.current = document.activeElement as HTMLElement | null;

    // Lock body scroll
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Focus close button initially
    const closeBtn = modalRef.current?.querySelector<HTMLButtonElement>('[data-close-button]');
    closeBtn?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'Tab') {
        // Focus trap
        if (!modalRef.current) return;
        const focusableElements = modalRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusableElements.length === 0) return;

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey && document.activeElement === firstElement) {
          e.preventDefault();
          lastElement.focus();
        } else if (!e.shiftKey && document.activeElement === lastElement) {
          e.preventDefault();
          firstElement.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previouslyFocusedElement.current?.focus();
    };
  }, [isOpen, onClose, handleNext, handlePrev]);

  // Touch gesture swipe handlers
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
    const minSwipeDistance = 45;

    if (distance > minSwipeDistance) {
      handleNext();
    } else if (distance < -minSwipeDistance) {
      handlePrev();
    }
  };

  if (!isOpen) return null;

  const safeIndex = availablePhotos.length > 0
    ? Math.min(Math.max(0, currentIndex), availablePhotos.length - 1)
    : 0;
  const currentPhoto = availablePhotos[safeIndex];
  const hasPhotos = availablePhotos.length > 0 && !!currentPhoto;

  return (
    <div
      className={styles.overlay}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      data-testid="vehicle-lightbox-overlay"
    >
      <div
        ref={modalRef}
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`lightbox-title-${vehicle.id}`}
        aria-describedby={`lightbox-desc-${vehicle.id}`}
        data-testid="vehicle-lightbox-modal"
      >
        {/* Header */}
        <header className={styles.header}>
          <div className={styles.headerInfo}>
            <div className={styles.titleRow}>
              <h2 id={`lightbox-title-${vehicle.id}`} className={styles.title}>
                {vehicle.displayName}
              </h2>
              <span className={styles.confirmedBadge}>
                {vehicle.confirmedLabel}
              </span>
            </div>
            <p id={`lightbox-desc-${vehicle.id}`} className={styles.subtitle}>
              <span
                className={styles.colorDot}
                style={{ backgroundColor: vehicle.exteriorColorHex }}
                aria-hidden="true"
              />
              <span>{vehicle.exteriorColor}</span>
              <span>•</span>
              <span>{vehicle.year} Model</span>
              <span>•</span>
              <span>{vehicle.category}</span>
            </p>
          </div>

          <button
            type="button"
            className={styles.closeButton}
            onClick={onClose}
            aria-label="Close photo viewer"
            data-close-button="true"
            data-testid="lightbox-close-btn"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </header>

        {/* Stage */}
        <div
          className={styles.stage}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          data-testid="lightbox-stage"
        >
          {availablePhotos.length > 1 && (
            <>
              <button
                type="button"
                className={`${styles.navButton} ${styles.navPrev}`}
                onClick={handlePrev}
                aria-label="Previous photo"
                data-testid="lightbox-prev-btn"
              >
                <svg
                  width="24"
                  height="24"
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
                className={`${styles.navButton} ${styles.navNext}`}
                onClick={handleNext}
                aria-label="Next photo"
                data-testid="lightbox-next-btn"
              >
                <svg
                  width="24"
                  height="24"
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

          {hasPhotos ? (
            <div className={styles.imageWrapper}>
              <img
                src={currentPhoto.src}
                alt={currentPhoto.alt || `${vehicle.displayName} - ${currentPhoto.angleLabel}`}
                className={styles.mainImage}
                onError={() => handleImageError(currentPhoto.id)}
                data-testid="lightbox-main-image"
              />
            </div>
          ) : (
            <div className={styles.fallbackContainer} data-testid="lightbox-fallback-unavailable">
              <div className={styles.fallbackIconCircle} aria-hidden="true">
                <span className="material-symbols-outlined" style={{ fontSize: '3rem' }}>
                  directions_car
                </span>
              </div>
              <p className={styles.fallbackTitle}>Vehicle photo temporarily unavailable</p>
              <p className={styles.fallbackSubtitle}>
                High-resolution photography is currently being updated for this vehicle.
              </p>
            </div>
          )}

          {hasPhotos && (
            <div className={styles.statusPills}>
              <span className={styles.anglePill} data-testid="lightbox-angle-pill">
                {currentPhoto.angleLabel}
              </span>
              <span className={styles.counterPill} data-testid="lightbox-counter-pill">
                {safeIndex + 1} / {availablePhotos.length}
              </span>
            </div>
          )}
        </div>

        {/* Footer Thumbnails & Meta */}
        <footer className={styles.footer}>
          {availablePhotos.length > 1 && (
            <div
              className={styles.thumbnailsList}
              role="tablist"
              aria-label="Vehicle photographs"
              data-testid="lightbox-thumbnails-list"
            >
              {availablePhotos.map((photo, index) => {
                const isActive = index === safeIndex;
                return (
                  <button
                    key={photo.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`View photo ${index + 1}: ${photo.angleLabel}`}
                    className={`${styles.thumbnailButton} ${isActive ? styles.thumbnailActive : ''}`}
                    onClick={() => setCurrentIndex(index)}
                    data-testid={`lightbox-thumb-${index}`}
                  >
                    <img
                      src={photo.thumbnailSrc || photo.src}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                    />
                  </button>
                );
              })}
            </div>
          )}

          <div className={styles.disclaimerBar}>
            <p className={styles.disclaimerText}>
              Temporary development visual asset. Zero vehicle registration numbers visible.
            </p>
            <p className={styles.keyboardHint}>
              Press <kbd>Esc</kbd> to exit, <kbd>←</kbd> <kbd>→</kbd> to navigate
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
};
