import { useCallback, useState } from 'react';
import { fetchBestOptions } from '../api/bestOptions';
import { errorMessage } from '../api/client';
import type { BestOption } from '../api/types/types';

export function useBestOptions() {
  const [options, setOptions] = useState<BestOption[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const search = useCallback(async (hours: number) => {
  setLoading(true);
  setError(null);
  try {
    const result = await fetchBestOptions(hours);
    setOptions(result);
    return result;
  } catch (e) {
    setError(errorMessage(e));
    return null;
  } finally {
    setLoading(false);
  }
}, [])

  const reset = useCallback(() => {
    setOptions(null);
    setError(null);
  }, [])

  return { options, loading, error, search, reset };
}