import type { Charger, OccupiedSlot } from './types/types';
import { request } from './client';

export const getChargers = () => request<Charger[]>('/api/chargers');

export const getAvailableChargers = (from: string, hours: number) =>  request<Charger[]>(`/api/chargers/available?${new URLSearchParams({ from, hours: String(hours) })}`)

export const getOccupied = (chargerId: number) => request<OccupiedSlot[]>(`/api/chargers/${chargerId}/occupied`)