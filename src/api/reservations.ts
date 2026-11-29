import type { Reservation, CreateReservationRequest } from './types/types';
import { request } from './client';

export const createReservation = (body: CreateReservationRequest) =>
  request<unknown>('/api/reservations', { method: 'POST', body: JSON.stringify(body) });

export const getReservations = () => request<Reservation[]>('/api/reservations');

export const cancelReservation = (id: number) =>
  request<void>(`/api/reservations/${id}`, { method: 'DELETE' });