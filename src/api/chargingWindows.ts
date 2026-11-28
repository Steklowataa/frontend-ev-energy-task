import type { ChargingWindow } from './types/types';
import { request } from './client';

export const getChargingWindows = (hours: number) =>
  request<ChargingWindow[]>(`/api/charging-window?hours=${hours}`);