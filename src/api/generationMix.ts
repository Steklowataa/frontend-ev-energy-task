import { request } from './client';
import type { DailyMix } from './types/types';

export const getGenerationMix = () => request<DailyMix[]>('/api/generation-mix');