import type { Charger } from '../api/types/types';

export const googleMapsUrl = (c: Pick<Charger, 'latitude' | 'longitude'>) =>
  `https://www.google.com/maps/search/?api=1&query=${c.latitude},${c.longitude}`;