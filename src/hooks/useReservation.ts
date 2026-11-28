import { useState } from 'react';
import { errorMessage } from '../api/client';
import { createReservation } from '../api/reservations';
import type { CreateReservationRequest } from '../api/types/types';

type Status = 'idle' | 'loading' | 'success' | 'error';

export function useReservation() {
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState<string | null>(null);

  const reserve = async (request: CreateReservationRequest) => {
    setStatus('loading');
    setError(null);
    try {
      await createReservation(request);
      setStatus('success');
    } catch (e) {
      setError(errorMessage(e));
      setStatus('error');
    }
  };

  return { status, error, reserve };
}