import { useCallback, useEffect, useState } from 'react';
import { errorMessage } from '../api/client';
import { getGenerationMix } from '../api/generationMix';
import type { DailyMix } from '../api/types/types';

export function useGenerationMix() {
  const [days, setDays] = useState<DailyMix[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setDays(await getGenerationMix());
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return { days, loading, error, reload: load };
}