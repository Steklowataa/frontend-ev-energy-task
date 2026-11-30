import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { OccupiedSlot } from '../../api/types/types';
import { getFreeStartMinutes } from '../../lib/freeHours';

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date('2026-11-29T10:15:00Z'));
});
afterEach(() => vi.useRealTimers());

describe('getFreeStartMinutes', () => {
  it('nie oferuje godzin z przeszłości', () => {
    const result = getFreeStartMinutes('2026-11-29', 2, []);
    expect(result[0]).toBe(10 * 60 + 30);
  });

  it('przyszły dzień ma 48 startów co 30 minut', () => {
    const result = getFreeStartMinutes('2026-11-30', 2, []);
    expect(result).toHaveLength(48);
    expect(result[0]).toBe(0);
    expect(result.at(-1)).toBe(23 * 60 + 30);
  });

  it('pomija starty, które nakładają się na zajęty termin', () => {
    const occupied: OccupiedSlot[] = [{ from: '2026-11-30T14:00:00Z', to: '2026-11-30T17:00:00Z' }];
    const result = getFreeStartMinutes('2026-11-30', 2, occupied);

    expect(result).not.toContain(12 * 60 + 30); // 12:30-14:30 wchodzi w zajęty termin
    expect(result).not.toContain(16 * 60 + 30); // 16:30-18:30 też
    expect(result).toContain(12 * 60);          // 12:00-14:00 kończy się, gdy tamten się zaczyna
    expect(result).toContain(17 * 60);          // 17:00 zaczyna się, gdy tamten się kończy
  });

  it('dłuższa rezerwacja ma mniej wolnych startów', () => {
    const occupied: OccupiedSlot[] = [{ from: '2026-11-30T14:00:00Z', to: '2026-11-30T15:00:00Z' }];
    const short = getFreeStartMinutes('2026-11-30', 1, occupied);
    const long = getFreeStartMinutes('2026-11-30', 4, occupied);
    expect(long.length).toBeLessThan(short.length);
  });
});