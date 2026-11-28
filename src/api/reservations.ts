import type { CreateReservationRequest } from './types/types';
import { request } from './client';

export const createReservation = (body: CreateReservationRequest) =>
  request<unknown>('/api/reservations', { method: 'POST', body: JSON.stringify(body) });