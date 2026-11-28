import { useEffect, useState } from 'react';
import { getChargers } from '../api/chargers';
import { errorMessage } from '../api/client';
import type { Charger } from '../api/types/types';

export function useCharger() {
  const [chargers, setChargers] = useState<Charger[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getChargers().then(setChargers).catch((e) => setError(errorMessage(e)));
  }, []);

  return { chargers, error };
}