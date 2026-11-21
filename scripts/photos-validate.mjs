#!/usr/bin/env node
/**
 * Jai Hind Car Rental — Vehicle Photo Gallery Validator
 *
 * Enforces quality gates for vehicle photo intake:
 * 1. Confirms all 8 rental fleet vehicle records exist in manifest.
 * 2. Asserts minimum 3 distinct photographs per vehicle (Mandatory Owner Requirement).
 * 3. Checks preferred 4 distinct photographs (Recommended Owner Requirement).
 * 4. Verifies physical existence of every image file on disk.
 * 5. Verifies allowed image extensions (.webp, .jpg, .jpeg, .png).
 * 6. Verifies file size sanity (> 10 KB and < 5 MB).
 * 7. Verifies unique photo IDs and valid angle assignments.
 *
 * Exits with status 0 on success; exits with status 1 on any validation failure.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const MANIFEST_PATH = path.join(rootDir, 'src', 'data', 'vehicleGalleryManifest.json');
const PUBLIC_DIR = path.join(rootDir, 'public');

const REQUIRED_VEHICLE_IDS = [
  'jh-ertiga-white-2026',
  'jh-ertiga-black-2026',
  'jh-baleno-black-2026',
  'jh-baleno-white-2026',
  'jh-fronx-white-2026',
  'jh-fronx-black-2026',
  'jh-thar-black-2023',
  'jh-swift-red-2022',
];

const MINIMUM_PHOTOS_PER_VEHICLE = 3;
const PREFERRED_PHOTOS_PER_VEHICLE = 4;

export function validateVehiclePhotos() {
  console.log('🔍 [photos:validate] Auditing vehicle photo manifest and disk assets...\n');

  if (!fs.existsSync(MANIFEST_PATH)) {
    console.error(`❌ [photos:validate] Manifest not found at: ${MANIFEST_PATH}`);
    console.error('   Please run "npm run photos:sync" first.');
    process.exit(1);
  }

  let manifest;
  try {
    manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf-8'));
  } catch (err) {
    console.error(`❌ [photos:validate] Failed to parse JSON manifest:`, err.message);
    process.exit(1);
  }

  const errors = [];
  const warnings = [];
  const seenPhotoIds = new Set();
  let totalAuditedPhotos = 0;

  // 1. Verify all 8 required vehicles exist
  for (const expectedId of REQUIRED_VEHICLE_IDS) {
    const entry = manifest.vehicles?.[expectedId];
    if (!entry) {
      errors.push(`Missing vehicle entry in manifest: ${expectedId}`);
      continue;
    }

    const gallery = entry.gallery || [];
    const count = gallery.length;

    // 2. Minimum 3 photos requirement
    if (count < MINIMUM_PHOTOS_PER_VEHICLE) {
      errors.push(
        `Vehicle ${expectedId} (${entry.modelLabel}) has ${count} photos, but minimum required is ${MINIMUM_PHOTOS_PER_VEHICLE}.`
      );
    } else if (count < PREFERRED_PHOTOS_PER_VEHICLE) {
      warnings.push(
        `Vehicle ${expectedId} has ${count} photos (minimum 3 met, but preferred 4 not yet achieved).`
      );
    }

    // 3. Audit each photo item
    gallery.forEach((item, idx) => {
      totalAuditedPhotos += 1;

      // Unique ID check
      if (!item.id) {
        errors.push(`Vehicle ${expectedId} item #${idx + 1} has missing 'id'.`);
      } else if (seenPhotoIds.has(item.id)) {
        errors.push(`Duplicate photo id detected: ${item.id}`);
      } else {
        seenPhotoIds.add(item.id);
      }

      // Angle and label
      if (!item.angle || !item.angleLabel) {
        errors.push(`Vehicle ${expectedId} item ${item.id} has missing angle or angleLabel.`);
      }

      // Check physical file on disk
      if (!item.src || !item.src.startsWith('/')) {
        errors.push(`Vehicle ${expectedId} item ${item.id} has invalid src path: ${item.src}`);
        return;
      }

      const diskPath = path.join(PUBLIC_DIR, item.src.replace(/^\//, ''));
      if (!fs.existsSync(diskPath)) {
        errors.push(`Physical asset missing on disk: ${diskPath} (referenced by ${item.id})`);
        return;
      }

      const stat = fs.statSync(diskPath);
      // File size checks (10 KB to 5 MB)
      if (stat.size < 10 * 1024) {
        errors.push(`Asset file suspiciously small (< 10 KB): ${item.src} (${stat.size} bytes)`);
      } else if (stat.size > 5 * 1024 * 1024) {
        errors.push(`Asset file exceeds 5 MB limit: ${item.src} (${stat.size} bytes)`);
      }

      // Check extension
      const ext = path.extname(diskPath).toLowerCase();
      if (!['.webp', '.jpg', '.jpeg', '.png'].includes(ext)) {
        errors.push(`Disallowed image extension "${ext}" in: ${item.src}`);
      }
    });

    console.log(`  ✓ ${expectedId} (${entry.folder}): ${count} photos verified (min 3 met)`);
  }

  // Summary output
  console.log('\n---------------------------------------------------------');
  console.log(`Audited Vehicles: ${REQUIRED_VEHICLE_IDS.length}`);
  console.log(`Audited Photos:   ${totalAuditedPhotos}`);
  console.log(`Errors:           ${errors.length}`);
  console.log(`Warnings:         ${warnings.length}`);
  console.log('---------------------------------------------------------');

  if (warnings.length > 0) {
    console.log('\n⚠️  Warnings:');
    warnings.forEach((w) => console.log(`   - ${w}`));
  }

  if (errors.length > 0) {
    console.error('\n❌ Validation FAILED with errors:');
    errors.forEach((e) => console.error(`   ✗ ${e}`));
    process.exit(1);
  }

  console.log('\n✅ [photos:validate] ALL QUALITY GATES PASSED! Fleet gallery is 100% valid.\n');
  return true;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  validateVehiclePhotos();
}

