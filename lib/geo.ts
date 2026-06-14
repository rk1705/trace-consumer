import type { Pharmacy } from "./pharmacies";

export type Coords = { lat: number; lng: number };

/** Entfernung in km zwischen zwei Punkten (Haversine). */
export function haversineKm(a: Coords, b: Coords): number {
  const R = 6371;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

function toRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

export type PharmacyWithDistance = Pharmacy & { distanceKm: number };

/** Apotheken nach Entfernung zum Ursprung sortieren. */
export function sortByDistance(
  pharmacies: Pharmacy[],
  origin: Coords,
): PharmacyWithDistance[] {
  return pharmacies
    .map((p) => ({ ...p, distanceKm: haversineKm(origin, { lat: p.lat, lng: p.lng }) }))
    .sort((a, b) => a.distanceKm - b.distanceKm);
}

export function formatDistance(km: number): string {
  if (km < 1) return `${Math.round(km * 1000)} m`;
  return `${km.toFixed(1).replace(".", ",")} km`;
}
