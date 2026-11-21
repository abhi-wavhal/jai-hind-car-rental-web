/**
 * Jai Hind Car Rental — Fleet Data Types
 * Strict typing for central vehicle catalogue and presentation components.
 */

export type VehicleMake = 'Maruti Suzuki' | 'Mahindra';

export type VehicleModelName = 'Ertiga' | 'Baleno' | 'Fronx' | 'Thar' | 'Swift';

export type VehicleCategory =
  | 'Premium MPV'
  | 'Premium Hatchback'
  | 'Compact Urban SUV'
  | 'Rugged SUV'
  | 'Compact Hatchback';

export type FuelType = 'diesel' | 'petrol' | 'cng' | null;

export type FuelConfirmationStatus = 'confirmed' | 'pending';

export type TransmissionType = 'Manual';

export type VehicleImageAngle =
  | 'front-three-quarter'
  | 'left-side'
  | 'rear-three-quarter'
  | 'right-side'
  | 'front'
  | 'rear'
  | 'interior'
  | 'cockpit'
  | 'detail';

export interface VehicleGalleryItem {
  /** Unique photo identifier, e.g. 'jh-ertiga-white-2026-01' */
  id: string;
  /** Image asset source path, e.g. '/images/vehicles/ertiga-white/01-front-three-quarter.webp' */
  src: string;
  /** Thumbnail image path, optional (defaults to src) */
  thumbnailSrc?: string;
  /** Accessible alternative text */
  alt: string;
  /** Perspective angle code */
  angle: VehicleImageAngle;
  /** Human-readable angle label, e.g. 'Front Three-Quarter' */
  angleLabel: string;
  /** Display sequence order (1-based) */
  order: number;
  /** Whether this photo is the hero/primary showroom image */
  isPrimary?: boolean;
}

export interface VehicleImages {
  /** Path to primary high-resolution photography or vector placeholder */
  primary: string;
  /** Path to thumbnail / card visual */
  thumbnail: string;
  /** Structured multi-angle gallery photos */
  gallery?: VehicleGalleryItem[];
  /** Screen reader and SEO alternative description */
  alt: string;
  /** Indicates whether the visual is a placeholder awaiting owner vehicle photography */
  isPlaceholder: boolean;
}

export interface VehicleSpecifications {
  seats: number;
  transmission: TransmissionType;
  fuelType: FuelType;
  fuelConfirmationStatus: FuelConfirmationStatus;
  year: number;
  exteriorColor: string;
}

export interface VehiclePricing {
  listPriceINR: number;
  offerPriceINR: number;
  rentalDurationHours: number;
  pickupTime: string;
  returnTime: string;
}

export interface Vehicle {
  /** Unique persistent identifier (e.g., 'jh-ertiga-white-2026') */
  id: string;
  /** URL-friendly route slug (e.g., 'maruti-ertiga-white') */
  slug: string;
  /** Automobile manufacturer */
  make: VehicleMake;
  /** Automobile model line */
  model: VehicleModelName;
  /** Full editorial display name */
  displayName: string;
  /** Simple owner-confirmed label (e.g. 'White Ertiga (2026)') */
  confirmedLabel: string;
  /** Vehicle classification */
  category: VehicleCategory;
  /** Model registration / manufacture year */
  year: number;
  /** Named exterior paint color */
  exteriorColor: string;
  /** Hex code representation for color indicator chips */
  exteriorColorHex: string;
  /** Certified seating capacity */
  seats: number;
  /** Transmission type (100% manual for confirmed fleet) */
  transmission: TransmissionType;
  /** Confirmed powertrain fuel type (diesel confirmed for Thar; null for others pending confirmation) */
  fuelType: FuelType;
  /** Confirmation state of fuel assignment */
  fuelConfirmationStatus: FuelConfirmationStatus;
  /** Standard catalog rate per 24-hour period in INR */
  listPriceINR: number;
  /** Promotional offer rate per 24-hour period in INR */
  offerPriceINR: number;
  /** Duration of rental clock (24 hours) */
  rentalDurationHours: number;
  /** Scheduled pickup time (12:00 PM) */
  pickupTime: string;
  /** Scheduled return time (12:00 PM next day) */
  returnTime: string;
  /** Replaceable vehicle image configuration */
  images: VehicleImages;
  /** Highlights & standard equipment */
  features: string[];
  /** Sequence order for showroom display */
  displayOrder: number;
}

/**
 * Returns simple owner-confirmed label format: `${Color} ${Model} (${Year})`
 * e.g., 'White Ertiga (2026)', 'Black Baleno (2026)'
 */
export function getVehicleConfirmedLabel(
  vehicle: Pick<Vehicle, 'exteriorColor' | 'model' | 'year'>
): string {
  return `${vehicle.exteriorColor} ${vehicle.model} (${vehicle.year})`;
}

