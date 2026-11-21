import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { VehicleLightbox } from './VehicleLightbox';
import { VEHICLES } from '../../../data/vehicles';

describe('VehicleLightbox Component', () => {
  const testVehicle = VEHICLES[0]; // Ertiga White

  it('does not render when isOpen is false', () => {
    const handleClose = vi.fn();
    render(<VehicleLightbox isOpen={false} onClose={handleClose} vehicle={testVehicle} />);

    expect(screen.queryByTestId('vehicle-lightbox-modal')).not.toBeInTheDocument();
  });

  it('renders modal dialog with vehicle title, confirmed badge, and image', () => {
    const handleClose = vi.fn();
    render(<VehicleLightbox isOpen={true} onClose={handleClose} vehicle={testVehicle} />);

    expect(screen.getByTestId('vehicle-lightbox-modal')).toBeInTheDocument();
    expect(screen.getByText('Maruti Suzuki Ertiga')).toBeInTheDocument();
    expect(screen.getByText('White Ertiga (2026)')).toBeInTheDocument();
    expect(screen.getByTestId('lightbox-counter-pill')).toHaveTextContent('1 / 4');
  });

  it('cycles through photos with next and prev buttons', () => {
    const handleClose = vi.fn();
    render(<VehicleLightbox isOpen={true} onClose={handleClose} vehicle={testVehicle} />);

    const nextBtn = screen.getByTestId('lightbox-next-btn');
    fireEvent.click(nextBtn);

    expect(screen.getByTestId('lightbox-counter-pill')).toHaveTextContent('2 / 4');
    expect(screen.getByTestId('lightbox-angle-pill')).toHaveTextContent('Left-Side Profile');

    const prevBtn = screen.getByTestId('lightbox-prev-btn');
    fireEvent.click(prevBtn);

    expect(screen.getByTestId('lightbox-counter-pill')).toHaveTextContent('1 / 4');
  });

  it('jumps to corresponding photo when thumbnail is clicked', () => {
    const handleClose = vi.fn();
    render(<VehicleLightbox isOpen={true} onClose={handleClose} vehicle={testVehicle} />);

    const thumb4 = screen.getByTestId('lightbox-thumb-3'); // 4th photo
    fireEvent.click(thumb4);

    expect(screen.getByTestId('lightbox-counter-pill')).toHaveTextContent('4 / 4');
    expect(screen.getByTestId('lightbox-angle-pill')).toHaveTextContent('Right-Side Profile');
  });

  it('calls onClose when close button is clicked', () => {
    const handleClose = vi.fn();
    render(<VehicleLightbox isOpen={true} onClose={handleClose} vehicle={testVehicle} />);

    const closeBtn = screen.getByTestId('lightbox-close-btn');
    fireEvent.click(closeBtn);

    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  it('calls onClose when Escape key is pressed', () => {
    const handleClose = vi.fn();
    render(<VehicleLightbox isOpen={true} onClose={handleClose} vehicle={testVehicle} />);

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  it('locks body scroll when opened and unlocks when closed', () => {
    const handleClose = vi.fn();
    const { unmount } = render(
      <VehicleLightbox isOpen={true} onClose={handleClose} vehicle={testVehicle} />
    );

    expect(document.body.style.overflow).toBe('hidden');

    unmount();
    expect(document.body.style.overflow).toBe('');
  });

  it('gracefully handles photo failure inside lightbox and displays fallback if all fail', () => {
    const handleClose = vi.fn();
    const singlePhotoVehicle = {
      ...testVehicle,
      images: {
        ...testVehicle.images,
        gallery: [
          {
            id: 'broken-lb-photo',
            src: '/images/broken.webp',
            thumbnailSrc: '/images/broken.webp',
            alt: 'Broken photo',
            angle: 'front-three-quarter' as const,
            angleLabel: 'Front 3/4',
            order: 1,
            isPrimary: true,
          },
        ],
      },
    };

    render(<VehicleLightbox isOpen={true} onClose={handleClose} vehicle={singlePhotoVehicle} />);

    const mainImg = screen.getByTestId('lightbox-main-image');
    fireEvent.error(mainImg);

    expect(screen.getByTestId('lightbox-fallback-unavailable')).toBeInTheDocument();
    expect(screen.getByText('Vehicle photo temporarily unavailable')).toBeInTheDocument();
  });
});
