/**
 * Jai Hind Car Rental — Central Vehicle Catalogue Data
 * Authoritative fleet records for all eight confirmed physical vehicles.
 *
 * Rules:
 * 1. Thar is confirmed Diesel.
 * 2. Ertiga, Baleno, Fronx, Swift use Petrol/CNG, but physical vehicle assignment is unconfirmed.
 *    Represented with fuelType: null, fuelConfirmationStatus: 'pending'.
 * 3. All vehicles have Manual transmission.
 * 4. All prices are in INR per 24-hour rental period (12 PM to 12 PM next day).
 * 5. Owner-confirmed colors only: White, Black, Red.
 * 6. Thar is described simply without unconfirmed 4x4 claims.
 */

import { Vehicle, VehicleModelName, VehicleGalleryItem } from '../types/vehicle';
import rawGalleryManifest from './vehicleGalleryManifest.json';

interface ManifestEntry {
  vehicleId: string;
  folder: string;
  modelLabel: string;
  imageCount: number;
  primaryImage: string | null;
  gallery: VehicleGalleryItem[];
}

interface GalleryManifest {
  schemaVersion: string;
  generatedAt: string;
  vehicles: Record<string, ManifestEntry>;
}

const galleryManifest = rawGalleryManifest as unknown as GalleryManifest;

export function getVehicleGallery(vehicleId: string): VehicleGalleryItem[] {
  return galleryManifest.vehicles?.[vehicleId]?.gallery ?? [];
}

/**
 * Shared model specifications baseline.
 * Guarantees zero duplicate pricing or seating discrepancies across vehicles of the same model line.
 */
export interface ModelSpecification {
  model: VehicleModelName;
  make: 'Maruti Suzuki' | 'Mahindra';
  seats: number;
  transmission: 'Manual';
  listPriceINR: number;
  offerPriceINR: number;
  category: Vehicle['category'];
}

export const MODEL_SPECIFICATIONS: Record<VehicleModelName, ModelSpecification> = {
  Ertiga: {
    model: 'Ertiga',
    make: 'Maruti Suzuki',
    seats: 7,
    transmission: 'Manual',
    listPriceINR: 3999,
    offerPriceINR: 3499,
    category: 'Premium MPV',
  },
  Baleno: {
    model: 'Baleno',
    make: 'Maruti Suzuki',
    seats: 5,
    transmission: 'Manual',
    listPriceINR: 2799,
    offerPriceINR: 2499,
    category: 'Premium Hatchback',
  },
  Fronx: {
    model: 'Fronx',
    make: 'Maruti Suzuki',
    seats: 5,
    transmission: 'Manual',
    listPriceINR: 2799,
    offerPriceINR: 2499,
    category: 'Compact Urban SUV',
  },
  Thar: {
    model: 'Thar',
    make: 'Mahindra',
    seats: 4,
    transmission: 'Manual',
    listPriceINR: 5499,
    offerPriceINR: 4999,
    category: 'Rugged SUV',
  },
  Swift: {
    model: 'Swift',
    make: 'Maruti Suzuki',
    seats: 5,
    transmission: 'Manual',
    listPriceINR: 2499,
    offerPriceINR: 2199,
    category: 'Compact Hatchback',
  },
};

/**
 * Base Fleet Registry — Exactly Eight Confirmed Physical Cars.
 */
const RAW_VEHICLES: Vehicle[] = [
  // 1. White Maruti Suzuki Ertiga (2026)
  {
    id: 'jh-ertiga-white-2026',
    slug: 'maruti-ertiga-white',
    make: MODEL_SPECIFICATIONS.Ertiga.make,
    model: MODEL_SPECIFICATIONS.Ertiga.model,
    displayName: 'Maruti Suzuki Ertiga',
    confirmedLabel: 'White Ertiga (2026)',
    category: MODEL_SPECIFICATIONS.Ertiga.category,
    year: 2026,
    exteriorColor: 'White',
    exteriorColorHex: '#FFFFFF',
    seats: MODEL_SPECIFICATIONS.Ertiga.seats,
    transmission: MODEL_SPECIFICATIONS.Ertiga.transmission,
    fuelType: null,
    fuelConfirmationStatus: 'pending',
    listPriceINR: MODEL_SPECIFICATIONS.Ertiga.listPriceINR,
    offerPriceINR: MODEL_SPECIFICATIONS.Ertiga.offerPriceINR,
    rentalDurationHours: 24,
    pickupTime: '12:00 PM',
    returnTime: '12:00 PM (Next Day)',
    images: {
      primary: '/images/vehicles/ertiga-white.webp',
      thumbnail: '/images/vehicles/ertiga-white.webp',
      alt: 'Maruti Suzuki Ertiga in White (7-Seater Self-Drive MPV)',
      isPlaceholder: true,
    },
    features: [
      '7 Comfortable Seats with Generous Legroom',
      'Dual Front Airbags & ABS with EBD',
      'Independent Rear Air Conditioning Vents',
      'SmartPlay Touchscreen Infotainment System',
      'Spacious Flexible Luggage Capacity',
    ],
    displayOrder: 1,
  },

  // 2. Black Maruti Suzuki Ertiga (2026)
  {
    id: 'jh-ertiga-black-2026',
    slug: 'maruti-ertiga-black',
    make: MODEL_SPECIFICATIONS.Ertiga.make,
    model: MODEL_SPECIFICATIONS.Ertiga.model,
    displayName: 'Maruti Suzuki Ertiga',
    confirmedLabel: 'Black Ertiga (2026)',
    category: MODEL_SPECIFICATIONS.Ertiga.category,
    year: 2026,
    exteriorColor: 'Black',
    exteriorColorHex: '#141416',
    seats: MODEL_SPECIFICATIONS.Ertiga.seats,
    transmission: MODEL_SPECIFICATIONS.Ertiga.transmission,
    fuelType: null,
    fuelConfirmationStatus: 'pending',
    listPriceINR: MODEL_SPECIFICATIONS.Ertiga.listPriceINR,
    offerPriceINR: MODEL_SPECIFICATIONS.Ertiga.offerPriceINR,
    rentalDurationHours: 24,
    pickupTime: '12:00 PM',
    returnTime: '12:00 PM (Next Day)',
    images: {
      primary: '/images/vehicles/ertiga-black.webp',
      thumbnail: '/images/vehicles/ertiga-black.webp',
      alt: 'Maruti Suzuki Ertiga in Black (7-Seater Self-Drive MPV)',
      isPlaceholder: true,
    },
    features: [
      '7 Comfortable Seats with Generous Legroom',
      'Dual Front Airbags & ABS with EBD',
      'Independent Rear Air Conditioning Vents',
      'SmartPlay Touchscreen Infotainment System',
      'Spacious Flexible Luggage Capacity',
    ],
    displayOrder: 2,
  },

  // 3. Black Maruti Suzuki Baleno (2026)
  {
    id: 'jh-baleno-black-2026',
    slug: 'maruti-baleno-black',
    make: MODEL_SPECIFICATIONS.Baleno.make,
    model: MODEL_SPECIFICATIONS.Baleno.model,
    displayName: 'Maruti Suzuki Baleno',
    confirmedLabel: 'Black Baleno (2026)',
    category: MODEL_SPECIFICATIONS.Baleno.category,
    year: 2026,
    exteriorColor: 'Black',
    exteriorColorHex: '#141416',
    seats: MODEL_SPECIFICATIONS.Baleno.seats,
    transmission: MODEL_SPECIFICATIONS.Baleno.transmission,
    fuelType: null,
    fuelConfirmationStatus: 'pending',
    listPriceINR: MODEL_SPECIFICATIONS.Baleno.listPriceINR,
    offerPriceINR: MODEL_SPECIFICATIONS.Baleno.offerPriceINR,
    rentalDurationHours: 24,
    pickupTime: '12:00 PM',
    returnTime: '12:00 PM (Next Day)',
    images: {
      primary: '/images/vehicles/baleno-black.webp',
      thumbnail: '/images/vehicles/baleno-black.webp',
      alt: 'Black Baleno (2026) — 5-Seater Self-Drive Rental',
      isPlaceholder: true,
    },
    features: [
      '5 Passenger Seating with Premium Fabric Upholstery',
      'SmartPlay Studio Audio with Bluetooth',
      'Apple CarPlay & Android Auto Integration',
      'Automatic Climate Control & Rear AC',
      'High City & Highway Fuel Efficiency',
    ],
    displayOrder: 3,
  },

  // 4. White Maruti Suzuki Baleno (2026)
  {
    id: 'jh-baleno-white-2026',
    slug: 'maruti-baleno-white',
    make: MODEL_SPECIFICATIONS.Baleno.make,
    model: MODEL_SPECIFICATIONS.Baleno.model,
    displayName: 'Maruti Suzuki Baleno',
    confirmedLabel: 'White Baleno (2026)',
    category: MODEL_SPECIFICATIONS.Baleno.category,
    year: 2026,
    exteriorColor: 'White',
    exteriorColorHex: '#FFFFFF',
    seats: MODEL_SPECIFICATIONS.Baleno.seats,
    transmission: MODEL_SPECIFICATIONS.Baleno.transmission,
    fuelType: null,
    fuelConfirmationStatus: 'pending',
    listPriceINR: MODEL_SPECIFICATIONS.Baleno.listPriceINR,
    offerPriceINR: MODEL_SPECIFICATIONS.Baleno.offerPriceINR,
    rentalDurationHours: 24,
    pickupTime: '12:00 PM',
    returnTime: '12:00 PM (Next Day)',
    images: {
      primary: '/images/vehicles/baleno-white.webp',
      thumbnail: '/images/vehicles/baleno-white.webp',
      alt: 'White Baleno (2026) — 5-Seater Self-Drive Rental',
      isPlaceholder: true,
    },
    features: [
      '5 Passenger Seating with Premium Fabric Upholstery',
      'SmartPlay Studio Audio with Bluetooth',
      'Apple CarPlay & Android Auto Integration',
      'Automatic Climate Control & Rear AC',
      'High City & Highway Fuel Efficiency',
    ],
    displayOrder: 4,
  },

  // 5. White Maruti Suzuki Fronx (2026)
  {
    id: 'jh-fronx-white-2026',
    slug: 'maruti-fronx-white',
    make: MODEL_SPECIFICATIONS.Fronx.make,
    model: MODEL_SPECIFICATIONS.Fronx.model,
    displayName: 'Maruti Suzuki Fronx',
    confirmedLabel: 'White Fronx (2026)',
    category: MODEL_SPECIFICATIONS.Fronx.category,
    year: 2026,
    exteriorColor: 'White',
    exteriorColorHex: '#FFFFFF',
    seats: MODEL_SPECIFICATIONS.Fronx.seats,
    transmission: MODEL_SPECIFICATIONS.Fronx.transmission,
    fuelType: null,
    fuelConfirmationStatus: 'pending',
    listPriceINR: MODEL_SPECIFICATIONS.Fronx.listPriceINR,
    offerPriceINR: MODEL_SPECIFICATIONS.Fronx.offerPriceINR,
    rentalDurationHours: 24,
    pickupTime: '12:00 PM',
    returnTime: '12:00 PM (Next Day)',
    images: {
      primary: '/images/vehicles/fronx-white.webp',
      thumbnail: '/images/vehicles/fronx-white.webp',
      alt: 'White Fronx (2026) — 5-Seater Self-Drive Rental',
      isPlaceholder: true,
    },
    features: [
      'Commanding Stance & High Ground Clearance',
      'LED Headlamps & Daytime Running Lights',
      'Touchscreen Infotainment with Wireless Connectivity',
      'Electronic Stability Program (ESP)',
      'Comfortable 5-Seater Cabin with Isofix Anchors',
    ],
    displayOrder: 5,
  },

  // 6. Black Maruti Suzuki Fronx (2026)
  {
    id: 'jh-fronx-black-2026',
    slug: 'maruti-fronx-black',
    make: MODEL_SPECIFICATIONS.Fronx.make,
    model: MODEL_SPECIFICATIONS.Fronx.model,
    displayName: 'Maruti Suzuki Fronx',
    confirmedLabel: 'Black Fronx (2026)',
    category: MODEL_SPECIFICATIONS.Fronx.category,
    year: 2026,
    exteriorColor: 'Black',
    exteriorColorHex: '#141416',
    seats: MODEL_SPECIFICATIONS.Fronx.seats,
    transmission: MODEL_SPECIFICATIONS.Fronx.transmission,
    fuelType: null,
    fuelConfirmationStatus: 'pending',
    listPriceINR: MODEL_SPECIFICATIONS.Fronx.listPriceINR,
    offerPriceINR: MODEL_SPECIFICATIONS.Fronx.offerPriceINR,
    rentalDurationHours: 24,
    pickupTime: '12:00 PM',
    returnTime: '12:00 PM (Next Day)',
    images: {
      primary: '/images/vehicles/fronx-black.webp',
      thumbnail: '/images/vehicles/fronx-black.webp',
      alt: 'Black Fronx (2026) — 5-Seater Self-Drive Rental',
      isPlaceholder: true,
    },
    features: [
      'Commanding Stance & High Ground Clearance',
      'LED Headlamps & Daytime Running Lights',
      'Touchscreen Infotainment with Wireless Connectivity',
      'Electronic Stability Program (ESP)',
      'Comfortable 5-Seater Cabin with Isofix Anchors',
    ],
    displayOrder: 6,
  },

  // 7. Black Mahindra Thar (2023) — CONFIRMED DIESEL
  {
    id: 'jh-thar-black-2023',
    slug: 'mahindra-thar-black',
    make: MODEL_SPECIFICATIONS.Thar.make,
    model: MODEL_SPECIFICATIONS.Thar.model,
    displayName: 'Mahindra Thar',
    confirmedLabel: 'Black Thar (2023)',
    category: MODEL_SPECIFICATIONS.Thar.category,
    year: 2023,
    exteriorColor: 'Black',
    exteriorColorHex: '#141416',
    seats: MODEL_SPECIFICATIONS.Thar.seats,
    transmission: MODEL_SPECIFICATIONS.Thar.transmission,
    fuelType: 'diesel', // CONFIRMED
    fuelConfirmationStatus: 'confirmed',
    listPriceINR: MODEL_SPECIFICATIONS.Thar.listPriceINR,
    offerPriceINR: MODEL_SPECIFICATIONS.Thar.offerPriceINR,
    rentalDurationHours: 24,
    pickupTime: '12:00 PM',
    returnTime: '12:00 PM (Next Day)',
    images: {
      primary: '/images/vehicles/thar-black.webp',
      thumbnail: '/images/vehicles/thar-black.webp',
      alt: 'Black Thar (2023) — 4-Seater Diesel Self-Drive Rental',
      isPlaceholder: true,
    },
    features: [
      'Confirmed Diesel Engine',
      'Commanding High Ground Clearance',
      '4-Passenger Seating Configuration',
      'Manual Transmission',
      'Rugged All-Weather Interior with Washable Mats',
    ],
    displayOrder: 7,
  },

  // 8. Red Maruti Suzuki Swift (2022)
  {
    id: 'jh-swift-red-2022',
    slug: 'maruti-swift-red',
    make: MODEL_SPECIFICATIONS.Swift.make,
    model: MODEL_SPECIFICATIONS.Swift.model,
    displayName: 'Maruti Suzuki Swift',
    confirmedLabel: 'Red Swift (2022)',
    category: MODEL_SPECIFICATIONS.Swift.category,
    year: 2022,
    exteriorColor: 'Red',
    exteriorColorHex: '#C01C28',
    seats: MODEL_SPECIFICATIONS.Swift.seats,
    transmission: MODEL_SPECIFICATIONS.Swift.transmission,
    fuelType: null,
    fuelConfirmationStatus: 'pending',
    listPriceINR: MODEL_SPECIFICATIONS.Swift.listPriceINR,
    offerPriceINR: MODEL_SPECIFICATIONS.Swift.offerPriceINR,
    rentalDurationHours: 24,
    pickupTime: '12:00 PM',
    returnTime: '12:00 PM (Next Day)',
    images: {
      primary: '/images/vehicles/swift-red.webp',
      thumbnail: '/images/vehicles/swift-red.webp',
      alt: 'Red Swift (2022) — 5-Seater Self-Drive Rental',
      isPlaceholder: true,
    },
    features: [
      'Agile City Handling with Responsive Acceleration',
      'Exceptional Pune Urban & Outstation Fuel Economy',
      'Sporty Flat-Bottom Steering Wheel with Audio Controls',
      'Dual Front Airbags, ABS & Rear Parking Sensors',
      'Comfortable 5-Seater Cabin with Powerful Air Conditioning',
    ],
    displayOrder: 8,
  },
];

/**
 * Authoritative Central Fleet Registry.
 * Enriched with dynamic multi-angle photo gallery data from vehicleGalleryManifest.json.
 * Supports zero-code photo additions via "npm run photos:sync".
 */
export const VEHICLES: Vehicle[] = RAW_VEHICLES.map((vehicle) => {
  const gallery = getVehicleGallery(vehicle.id);
  const primary = gallery[0]?.src ?? vehicle.images.primary;
  return {
    ...vehicle,
    images: {
      ...vehicle.images,
      primary,
      thumbnail: primary,
      gallery,
    },
  };
});
