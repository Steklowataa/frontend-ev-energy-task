import { describe, expect, it } from 'vitest';
import { formatPercent, fuelLabel, isClean } from '../../lib/energy';

describe('isClean', () => {
  it('uznaje wiatr, słońce, wodę, atom i biomasę za czyste', () => {
    ['wind', 'solar', 'hydro', 'nuclear', 'biomass'].forEach((fuel) => expect(isClean(fuel)).toBe(true));
  });

  it('gaz, węgiel, import i inne nie są czyste', () => {
    ['gas', 'coal', 'imports', 'other'].forEach((fuel) => expect(isClean(fuel)).toBe(false));
  });
});

describe('fuelLabel', () => {
  it('tłumaczy znane źródła, a nieznane zostawia bez zmian', () => {
    expect(fuelLabel('wind')).toBe('Wiatr');
    expect(fuelLabel('fusion')).toBe('fusion');
  });
});

describe('formatPercent', () => {
  it('używa przecinka i jednego miejsca po przecinku', () => {
    expect(formatPercent(34.5)).toBe('34,5%');
    expect(formatPercent(0)).toBe('0,0%');
  });
});