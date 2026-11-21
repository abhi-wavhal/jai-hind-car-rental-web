#!/usr/bin/env node
/**
 * Jai Hind Car Rental — Vehicle Photo Intake & Manifest Generator
 *
 * Scans public/images/vehicles/<folder>/ for multi-angle vehicle photographs,
 * parses ordering and angle classifications, and generates the centralized
 * single-source-of-truth manifest in src/data/vehicleGalleryManifest.json.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const VEHICLES_PUBLIC_DIR = path.join(rootDir, 'public', 'images', 'vehicles');
const MANIFEST_OUTPUT_PATH = path.join(rootDir, 'src', 'data', 'vehicleGalleryManifest.json');

// Mapping of directory name to vehicle persistent ID and display information
const VEHICLE_DIR_MAP = {
  'ertiga-white': {
    vehicleId: 'jh-ertiga-white-2026',
    modelLabel: 'Maruti Suzuki Ertiga (Arctic White)',
  },
  'ertiga-black': {
    vehicleId: 'jh-ertiga-black-2026',
    modelLabel: 'Maruti Suzuki Ertiga (Prime Oxford Blue / Black)',
  },
  'baleno-black': {
    vehicleId: 'jh-baleno-black-2026',
    modelLabel: 'Maruti Suzuki Baleno (Celestial Black)',
  },
  'baleno-white': {
    vehicleId: 'jh-baleno-white-2026',
    modelLabel: 'Maruti Suzuki Baleno (Arctic White)',
  },
  'fronx-white': {
    vehicleId: 'jh-fronx-white-2026',
    modelLabel: 'Maruti Suzuki Fronx (Arctic White)',
  },
  'fronx-black': {
    vehicleId: 'jh-fronx-black-2026',
    modelLabel: 'Maruti Suzuki Fronx (Bluish Black)',
  },
  'thar-black': {
    vehicleId: 'jh-thar-black-2023',
    modelLabel: 'Mahindra Thar (Stealth Black)',
  },
  'swift-red': {
    vehicleId: 'jh-swift-red-2022',
    modelLabel: 'Maruti Suzuki Swift (Solid Fire Red)',
  },
};

const ANGLE_LABELS = {
  'front-three-quarter': 'Front Three-Quarter',
  'left-side': 'Left-Side Profile',
  'rear-three-quarter': 'Rear Three-Quarter',
  'right-side': 'Right-Side Profile',
  front: 'Direct Front Elevation',
  rear: 'Direct Rear Elevation',
  interior: 'Interior & Cabin',
  cockpit: 'Dashboard & Controls',
  boot: 'Boot & Cargo Space',
  detail: 'Exterior Detail',
};

function parseFilename(filename, folderName) {
  const ext = path.extname(filename).toLowerCase();
  if (!['.webp', '.jpg', '.jpeg', '.png'].includes(ext)) {
    return null;
  }

  const base = path.basename(filename, ext);
  // Match pattern: 01-front-three-quarter or 1_front-three-quarter
  const match = base.match(/^(\d+)[\-_]([a-z0-9\-]+)$/i);

  let order = 99;
  let rawAngle = base;
  if (match) {
    order = parseInt(match[1], 10);
    rawAngle = match[2].toLowerCase();
  }

  const angle = Object.prototype.hasOwnProperty.call(ANGLE_LABELS, rawAngle)
    ? rawAngle
    : 'detail';
  const angleLabel = ANGLE_LABELS[angle] || 'Vehicle View';

  return {
    order,
    angle,
    angleLabel,
    filename,
    ext,
  };
}

export function syncVehiclePhotos() {
  console.log('🔄 [photos:sync] Scanning vehicle directories in:', VEHICLES_PUBLIC_DIR);

  if (!fs.existsSync(VEHICLES_PUBLIC_DIR)) {
    console.error('❌ Vehicle directory does not exist:', VEHICLES_PUBLIC_DIR);
    process.exit(1);
  }

  const manifest = {
    schemaVersion: '1.0.0',
    generatedAt: new Date().toISOString(),
    vehicles: {},
  };

  let totalImagesCount = 0;
  const entries = fs.readdirSync(VEHICLES_PUBLIC_DIR, { withFileTypes: true });

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;

    const folderName = entry.name;
    const config = VEHICLE_DIR_MAP[folderName];
    if (!config) {
      console.warn(`⚠️  Ignoring unknown directory: ${folderName}`);
      continue;
    }

    const folderPath = path.join(VEHICLES_PUBLIC_DIR, folderName);
    const files = fs.readdirSync(folderPath);

    const parsedItems = [];
    for (const f of files) {
      const parsed = parseFilename(f, folderName);
      if (!parsed) continue;

      const webPath = `/images/vehicles/${folderName}/${parsed.filename}`;
      parsedItems.push({
        id: `${config.vehicleId}-${String(parsed.order).padStart(2, '0')}`,
        src: webPath,
        thumbnailSrc: webPath,
        alt: `${config.modelLabel} — ${parsed.angleLabel}`,
        angle: parsed.angle,
        angleLabel: parsed.angleLabel,
        order: parsed.order,
      });
    }

    // Sort ascending by order
    parsedItems.sort((a, b) => a.order - b.order);

    // Normalize order and set isPrimary on first
    parsedItems.forEach((item, index) => {
      item.order = index + 1;
      item.isPrimary = index === 0;
    });

    manifest.vehicles[config.vehicleId] = {
      vehicleId: config.vehicleId,
      folder: folderName,
      modelLabel: config.modelLabel,
      imageCount: parsedItems.length,
      primaryImage: parsedItems.length > 0 ? parsedItems[0].src : null,
      gallery: parsedItems,
    };

    totalImagesCount += parsedItems.length;
    console.log(`  ✓ ${folderName} (${config.vehicleId}): ${parsedItems.length} photos synced`);
  }

  // Ensure output directory exists
  const outDir = path.dirname(MANIFEST_OUTPUT_PATH);
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }

  fs.writeFileSync(MANIFEST_OUTPUT_PATH, JSON.stringify(manifest, null, 2), 'utf-8');
  console.log(`\n✅ [photos:sync] Manifest successfully written to:`);
  console.log(`   ${MANIFEST_OUTPUT_PATH}`);
  console.log(`   Vehicles: ${Object.keys(manifest.vehicles).length} | Total Photos: ${totalImagesCount}\n`);

  return manifest;
}

// Execute directly if run as CLI script
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  syncVehiclePhotos();
}

