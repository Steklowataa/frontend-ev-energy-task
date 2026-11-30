import { afterEach, describe, expect, it, vi } from 'vitest';
import { formatDayMonth, formatRange, londonToUtcMs, pluralHours, todayLondon } from '../../lib/format';

afterEach(() => vi.useRealTimers());

describe('londonToUtcMs', () => {
  it('zimą Londyn to UTC+0', () => {
    expect(londonToUtcMs('2026-11-29', 14 * 60)).toBe(Date.UTC(2026, 10, 29, 14));
  });

  it('latem Londyn to UTC+1', () => {
    expect(londonToUtcMs('2026-07-15', 14 * 60)).toBe(Date.UTC(2026, 6, 15, 13));
  });

  it('północ w lecie wypada dzień wcześniej w UTC', () => {
    expect(londonToUtcMs('2026-07-15', 0)).toBe(Date.UTC(2026, 6, 14, 23));
  });
});

describe('todayLondon', () => {
  it('zwraca datę w Londynie, a nie w UTC', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-07-15T23:30:00Z')); 
    expect(todayLondon()).toBe('2026-07-16');
  });

  it('zimą data się zgadza z UTC', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-11-29T23:30:00Z'));
    expect(todayLondon()).toBe('2026-11-29');
  });
});

describe('formatRange', () => {
  it('pokazuje godziny w czasie londyńskim', () => {
    const text = formatRange('2026-07-15T13:00:00Z', '2026-07-15T16:00:00Z');
    expect(text).toContain('14:00');
    expect(text).toContain('17:00');
  });
});

describe('formatDayMonth', () => {
  it('formatuje datę po polsku', () => {
    expect(formatDayMonth('2026-11-26')).toBe('26 listopada');
  });
});

describe('pluralHours', () => {
  it('odmienia słowo "godzin"', () => {
    expect(pluralHours(1)).toBe('godziny');
    expect(pluralHours(2)).toBe('godzin');
  });
});