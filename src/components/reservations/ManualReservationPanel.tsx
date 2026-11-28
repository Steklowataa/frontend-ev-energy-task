import { useEffect, useMemo, useState } from 'react';
import { X } from 'lucide-react';
import { useOccupied } from '../../hooks/useOccupied';
import { useReservation } from '../../hooks/useReservation';
import { formatRange } from '../../lib/format';
import { getFreeStartMinutes } from '../../lib/freeHours';
import { HOUR_MS, londonToUtcMs, todayLondon } from '../../lib/format';
import type { Charger } from '../../api/types/types';
import { Button } from '../ui/Button';
import { GlassPanel } from '../ui/GlassPanel';
import { DatePicker } from './DatePicker';
import { DurationStepper } from './DurationStepper';
import { FormField } from './FormField';
import { TimePicker } from './TimePicker';

interface Props {
  charger: Charger;
  onClose: () => void;
}

export function ManualReservationPanel({ charger, onClose }: Props) {
  const { slots, reload } = useOccupied(charger.id);
  const { status, error, reserve } = useReservation();

  const [date, setDate] = useState(todayLondon());
  const [duration, setDuration] = useState(2);
  const [startMinute, setStartMinute] = useState<number | null>(null);

  const freeStarts = useMemo(() => getFreeStartMinutes(date, duration, slots), [date, duration, slots]);

  useEffect(() => {
    if (startMinute !== null && !freeStarts.includes(startMinute)) setStartMinute(null);
  }, [freeStarts, startMinute]);

  const fromMs = startMinute === null ? null : londonToUtcMs(date, startMinute);

  const handleReserve = async () => {
    if (fromMs === null) return;
    await reserve({ chargerId: charger.id, from: new Date(fromMs).toISOString(), hours: duration });
    await reload();
  };

  return (
    <GlassPanel className="relative flex w-booking flex-col gap-4 p-5">
      <button type="button" onClick={onClose} aria-label="Zamknij" className="absolute right-3 top-3">
        <X size={18} />
      </button>

      <header className="pr-6">
        <h3 className="text-xl font-semibold">{charger.name}</h3>
        <p className="text-sm font-semibold text-white/80">{charger.location}</p>
      </header>

      <FormField label="Dzień (czas londyński)">
        <DatePicker value={date} onChange={setDate} />
      </FormField>

      <FormField label="Czas ładowania">
        <DurationStepper value={duration} onChange={setDuration} />
      </FormField>

      <FormField label="Godzina rozpoczęcia">
        <TimePicker minutes={freeStarts} value={startMinute} onChange={setStartMinute} />
      </FormField>

      {fromMs !== null && (
        <p className="text-center text-sm font-semibold">
          {formatRange(new Date(fromMs).toISOString(), new Date(fromMs + duration * HOUR_MS).toISOString())}
        </p>
      )}

      {status === 'success' && startMinute === null && <p className="text-sm font-semibold text-success">Zarezerwowano ✓</p>}
      {error && <p className="text-xs text-danger">{error}</p>}

      <Button onClick={handleReserve} disabled={startMinute === null || status === 'loading'}>
        {status === 'loading' ? 'Rezerwuję…' : 'Zarezerwuj'}
      </Button>
    </GlassPanel>
  );
}