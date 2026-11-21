import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { VehicleGallery } from './VehicleGallery';
import { VEHICLES } from '../../../data/vehicles';

describe('VehicleGallery Component', () => {
  const testVehicle = VEHICLES[0]; // Ertiga White (has 4 photos)

  it('renders initial photo with angle label and counter pill', () => {
    render(<VehicleGallery vehicle={testVehicle} />);

    expect(screen.getByTestId('gallery-angle-badge')).toHaveTextContent('Front Three-Quarter');
    expect(screen.getByTestId('gallery-counter-badge')).toHaveTextContent('1 / 4');
    expect(screen.getByTestId('view-all-photos-btn')).toHaveTextContent('4 Photos');
  });

  it('cycles through photos when next and prev buttons are clicked', () => {
    render(<VehicleGallery vehicle={testVehicle} />);

    const nextBtn = screen.getByTestId('gallery-next-btn');
    const prevBtn = screen.getByTestId('gallery-prev-btn');

    // Click next -> photo 2
    fireEvent.click(nextBtn);
    expect(screen.getByTestId('gallery-counter-badge')).toHaveTextContent('2 / 4');
    expect(screen.getByTestId('gallery-angle-badge')).toHaveTextContent('Left-Side Profile');

    // Click next -> photo 3
    fireEvent.click(nextBtn);
    expect(screen.getByTestId('gallery-counter-badge')).toHaveTextContent('3 / 4');

    // Click prev -> back to photo 2
    fireEvent.click(prevBtn);
    expect(screen.getByTestId('gallery-counter-badge')).toHaveTextContent('2 / 4');
  });

  it('jumps to corresponding photo when dot indicator is clicked', () => {
    render(<VehicleGallery vehicle={testVehicle} />);

    const dot3 = screen.getByTestId('gallery-dot-2'); // 3rd photo (0-indexed)
    fireEvent.click(dot3);

    expect(screen.getByTestId('gallery-counter-badge')).toHaveTextContent('3 / 4');
    expect(screen.getByTestId('gallery-angle-badge')).toHaveTextContent('Rear Three-Quarter');
  });

  it('opens Lightbox viewer when "View All Photos" button is clicked', () => {
    render(<VehicleGallery vehicle={testVehicle} />);

    expect(screen.queryByTestId('vehicle-lightbox-modal')).not.toBeInTheDocument();

    const viewAllBtn = screen.getByTestId('view-all-photos-btn');
    fireEvent.click(viewAllBtn);

    expect(screen.getByTestId('vehicle-lightbox-modal')).toBeInTheDocument();
  });

  it('skips failed photo and dynamically adjusts counter when an individual image fails', () => {
    render(<VehicleGallery vehicle={testVehicle} />);

    // Simulate error on first image
    const mainImg = screen.getByTestId('gallery-main-image');
    fireEvent.error(mainImg);

    // After failure of 1 photo out of 4, total available becomes 3
    expect(screen.getByTestId('gallery-counter-badge')).toHaveTextContent('1 / 3');
    expect(screen.getByTestId('view-all-photos-btn')).toHaveTextContent('3 Photos');
    // Ensure no broken image icon or error crash
    expect(screen.queryByTestId('gallery-fallback-unavailable')).not.toBeInTheDocument();
  });

  it('renders graceful fallback when all photographs fail to load', () => {
    // Create vehicle with a single photo that fails
    const singlePhotoVehicle = {
      ...testVehicle,
      images: {
        ...testVehicle.images,
        gallery: [
          {
            id: 'failing-photo-1',
            src: '/images/broken-test.webp',
            thumbnailSrc: '/images/broken-test.webp',
            alt: 'Broken photo',
            angle: 'front-three-quarter' as const,
            angleLabel: 'Front 3/4',
            order: 1,
            isPrimary: true,
          },
        ],
      },
    };

    render(<VehicleGallery vehicle={singlePhotoVehicle} />);

    const mainImg = screen.getByTestId('gallery-main-image');
    fireEvent.error(mainImg);

    // Fallback message must appear
    expect(screen.getByTestId('gallery-fallback-unavailable')).toBeInTheDocument();
    expect(screen.getByText('Vehicle photo temporarily unavailable')).toBeInTheDocument();

    // Must NOT show navigation chevrons, dot strip, or photo counter
    expect(screen.queryByTestId('gallery-next-btn')).not.toBeInTheDocument();
    expect(screen.queryByTestId('gallery-prev-btn')).not.toBeInTheDocument();
    expect(screen.queryByTestId('gallery-dot-strip')).not.toBeInTheDocument();
    expect(screen.queryByTestId('gallery-counter-badge')).not.toBeInTheDocument();

    // Strictly ensure no customer-facing edit/upload controls exist
    expect(screen.queryByText(/upload/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/change image/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/replace/i)).not.toBeInTheDocument();
  });
});
