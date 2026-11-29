import { TIME_ZONE } from './config';
import type { Reservation } from '../api/types/types';

export type ReservationStatus = 'upcoming' | 'active' | 'past' | 'cancelled';

const dayFormat = new Intl.DateTimeFormat('en-CA', { timeZone: TIME_ZONE });
const DAY_MS = 86_400_000;


export const dayKey = (iso: string) => dayFormat.format(new Date(iso));

export function getStatus(r: Reservation, now = Date.now()): ReservationStatus {
  if (r.cancelled) return 'cancelled';
  if (Date.parse(r.to) <= now) return 'past';
  return Date.parse(r.from) <= now ? 'active' : 'upcoming';
}

export const canCancel = (r: Reservation) => {
  const s = getStatus(r);
  return s === 'upcoming' || s === 'active';
};

export function daysCovered(r: Reservation): string[] {
  const last = dayKey(new Date(Date.parse(r.to) - 1).toISOString());
  const days: string[] = [];
  let cursor = new Date(`${dayKey(r.from)}T00:00:00Z`).getTime();
  for (;;) {
    const key = new Date(cursor).toISOString().slice(0, 10);
    days.push(key);
    if (key >= last) return days;
    cursor += DAY_MS;
  }
}