import type { Charger } from '../api/types/types';

const EARTH_RADIUS_KM = 6371;
const toRad = (deg: number) => (deg * Math.PI) / 180;

function distanceKm(a: Charger, b: Charger) {
  const dLat = toRad(b.latitude - a.latitude);
  const dLng = toRad(b.longitude - a.longitude);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.latitude)) * Math.cos(toRad(b.latitude)) * Math.sin(dLng / 2) ** 2;
  return 2 * EARTH_RADIUS_KM * Math.asin(Math.sqrt(h));
}

export function findDensestCluster(chargers: Charger[], radiusKm: number): Charger[] {
  let best: Charger[] = [];

  for (const center of chargers) {
    const group = chargers.filter((c) => distanceKm(center, c) <= radiusKm);
    if (group.length > best.length) best = group;
  }

  return best;
}