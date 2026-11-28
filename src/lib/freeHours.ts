import type { OccupiedSlot } from '../api/types/types';
import { HOUR_MS, londonToUtcMs } from './format';

const STEP_MINUTES = 30;


export function getFreeStartMinutes(date: string, durationHours: number, occupied: OccupiedSlot[]): number[] {
  const now = Date.now();
  const busy = occupied.map((s) => [Date.parse(s.from), Date.parse(s.to)] as const);

  return Array.from({ length: (24 * 60) / STEP_MINUTES }, (_, i) => i * STEP_MINUTES).filter((m) => {
    const start = londonToUtcMs(date, m);
    const end = start + durationHours * HOUR_MS;
    return start >= now && busy.every(([from, to]) => !(from < end && to > start));
  });
}