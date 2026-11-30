import { afterEach, describe, expect, it, vi } from 'vitest';
import type { Reservation } from '../../api/types/types';
import { canCancel, daysCovered, getStatus } from '../../lib/reservation';

const make = (from: string, to: string, cancelled = false): Reservation => ({
  id: 1,
  chargerId: 1,
  chargerName: 'Charger A1',
  chargerLocation: 'London',
  chargerLatitude: 51.5,
  chargerLongitude: -0.1,
  chargerSpeed: 22,
  from,
  to,
  cancelled,
});

const at = (hour: number) => Date.UTC(2026, 10, 29, hour);
const r = make('2026-11-29T12:00:00Z', '2026-11-29T14:00:00Z');

afterEach(() => vi.useRealTimers());

describe('getStatus', () => {
  it('nadchodząca', () => expect(getStatus(r, at(10))).toBe('upcoming'));
  it('trwa', () => expect(getStatus(r, at(13))).toBe('active'));
  it('zakończona', () => expect(getStatus(r, at(15))).toBe('past'));
  it('anulowana ma pierwszeństwo przed czasem', () => {
    expect(getStatus(make(r.from, r.to, true), at(10))).toBe('cancelled');
  });
});

describe('canCancel', () => {
  it('można anulować nadchodzące i trwające, ale nie zakończone', () => {
    vi.useFakeTimers();

    vi.setSystemTime(at(10));
    expect(canCancel(r)).toBe(true);
    vi.setSystemTime(at(13));
    expect(canCancel(r)).toBe(true);
    vi.setSystemTime(at(15));
    expect(canCancel(r)).toBe(false);
  });

  it('anulowanej nie można anulować ponownie', () => {
    vi.useFakeTimers();
    vi.setSystemTime(at(10));
    expect(canCancel(make(r.from, r.to, true))).toBe(false);
  });
});

describe('daysCovered', () => {
  it('rezerwacja w jednym dniu', () => {
    expect(daysCovered(r)).toEqual(['2026-11-29']);
  });

  it('rezerwacja przez północ dotyka dwóch dni', () => {
    expect(daysCovered(make('2026-11-29T23:00:00Z', '2026-11-30T01:00:00Z'))).toEqual(['2026-11-29', '2026-11-30']);
  });

  it('kończąca się dokładnie o północy nie wchodzi w następny dzień', () => {
    expect(daysCovered(make('2026-11-29T22:00:00Z', '2026-11-30T00:00:00Z'))).toEqual(['2026-11-29']);
  });

  it('dni liczone są w czasie londyńskim', () => {
    expect(daysCovered(make('2026-07-15T22:30:00Z', '2026-07-15T23:30:00Z'))).toEqual(['2026-07-15', '2026-07-16']);
  });
});