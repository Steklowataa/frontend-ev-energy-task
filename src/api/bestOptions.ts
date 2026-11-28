import type { BestOption } from './types/types';
import { getAvailableChargers } from './chargers';
import { getChargingWindows } from './chargingWindows';


export async function fetchBestOptions(hours: number): Promise<BestOption[]> {
  const windows = await getChargingWindows(hours);

  return Promise.all(
    windows.map(async (w) => {
      const available = await getAvailableChargers(w.from, hours);
      return { ...w, availableChargers: [...available].sort((a, b) => b.speed - a.speed || a.id - b.id) };
    }),
  );
}