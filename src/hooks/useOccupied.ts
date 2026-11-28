import { useCallback, useEffect, useState } from 'react';
import { getOccupied } from '../api/chargers';
import type { OccupiedSlot } from '../api/types/types';

export function useOccupied(chargerId: number) {
  const [slots, setSlots] = useState<OccupiedSlot[]>([]);

  const reload = useCallback(
    () => getOccupied(chargerId).then(setSlots).catch(() => setSlots([])),
    [chargerId],
  );

  useEffect(() => {
    reload();
  }, [reload]);

  return { slots, reload };
}