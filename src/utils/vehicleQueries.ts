/**
 * Jai Hind Car Rental — Vehicle Query & Concierge Helpers
 * Utility methods for querying fleet records and generating WhatsApp enquiry links.
 */

import { VEHICLES } from '../data/vehicles';
import { Vehicle, VehicleCategory, VehicleModelName } from '../types/vehicle';

export const CONCIERGE_WHATSAPP_NUMBER = '917387614003';

/**
 * Returns all eight confirmed vehicles ordered by display sequence.
 */
export function getAllVehicles(): Vehicle[] {
  return [...VEHICLES].sort((a, b) => a.displayOrder - b.displayOrder);
}

/**
 * Finds a single vehicle by its persistent unique ID.
 */
export function getVehicleById(id: string): Vehicle | undefined {
  return VEHICLES.find((vehicle) => vehicle.id === id);
}

/**
 * Finds a single vehicle by its route slug or slug alias.
 * Supports canonical slugs ('maruti-ertiga-white') and simplified slugs ('ertiga-white').
 */
export function getVehicleBySlug(slug: string): Vehicle | undefined {
  if (!slug) return undefined;
  const clean = slug.toLowerCase().trim();
  return VEHICLES.find((vehicle) => {
    if (vehicle.slug.toLowerCase() === clean) return true;
    if (vehicle.id.toLowerCase() === clean) return true;
    const strippedSlug = vehicle.slug.replace(/^(maruti|mahindra)-/, '').toLowerCase();
    const strippedClean = clean.replace(/^(maruti|mahindra)-/, '').toLowerCase();
    return strippedSlug === strippedClean;
  });
}

/**
 * Retrieves all vehicles matching a given vehicle classification category.
 */
export function getVehiclesByCategory(category: VehicleCategory): Vehicle[] {
  return VEHICLES.filter((vehicle) => vehicle.category === category);
}

/**
 * Retrieves all color variants of a given model.
 */
export function getVehiclesByModel(model: VehicleModelName): Vehicle[] {
  return VEHICLES.filter((vehicle) => vehicle.model === model);
}

/**
 * Generates an authentic WhatsApp Concierge enquiry URL with pre-filled vehicle details.
 * Strictly adheres to owner-confirmed message structure.
 */
export function getWhatsAppEnquiryUrl(vehicle: Vehicle): string {
  const vehicleLabel = vehicle.confirmedLabel || vehicle.displayName;
  const message = `Hello Jai Hind Car Rental, I am interested in the ${vehicleLabel}. Please confirm availability and rental details.`;
  return `https://wa.me/${CONCIERGE_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

