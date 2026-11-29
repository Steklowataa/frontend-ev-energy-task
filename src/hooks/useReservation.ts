import { useState } from 'react';
import {  errorMessage } from '../api/client';
import { ApiError } from "../api/types/types"
import { createReservation } from '../api/reservations';
import type { CreateReservationRequest } from '../api/types/types';
import { useReservations } from './useReservationProvider';

type Status = 'idle' | 'loading' | 'success' | 'error';

export function useReservation() {
  const { refresh } = useReservations();
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState<string | null>(null);

  const reserve = async (request: CreateReservationRequest) => {
    setStatus('loading');
    setError(null);
    try {
      await createReservation(request);
      setStatus('success');
      await refresh();
    } catch (e) {
      setError(
        e instanceof ApiError && e.status === 409
          ? 'Ktoś właśnie zajął ten termin. Wybierz inną godzinę lub ładowarkę.'
          : errorMessage(e),
      );
      setStatus('error');
    }
  };

  return { status, error, reserve };
}