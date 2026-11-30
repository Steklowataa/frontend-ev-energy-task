import { describe, expect, it } from 'vitest';
import type { Charger } from '../../api/types/types';
import { findDensestCluster } from '../../lib/cluster';

const charger = (id: number, latitude: number, longitude: number): Charger => ({
  id,
  name: `Charger ${id}`,
  location: 'London',
  speed: 22,
  latitude,
  longitude,
});

describe('findDensestCluster', () => {
  const chargers = [
    charger(1, 51.5, -0.12),
    charger(2, 51.51, -0.13),
    charger(3, 51.52, -0.11),
    charger(4, 51.47, -0.49), 
  ];

  it('wybiera największe skupisko i pomija odległą ładowarkę', () => {
    expect(findDensestCluster(chargers, 5).map((c) => c.id)).toEqual([1, 2, 3]);
  });

  it('większy promień obejmuje też odległe ładowarki', () => {
    expect(findDensestCluster(chargers, 50)).toHaveLength(4);
  });

  it('pusta lista daje pusty wynik', () => {
    expect(findDensestCluster([], 5)).toEqual([]);
  });
});