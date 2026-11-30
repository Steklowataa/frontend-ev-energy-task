import { useState } from 'react';
import { X } from 'lucide-react';
import { useReservations } from '../../hooks/useReservationProvider';
import { GlassPanel } from '../ui/GlassPanel';
import { Tabs } from '../ui/Tabs';
import { ReservationCalendar } from './ReservationCalendar';
import { ReservationList } from './ReservationList';

type Tab = 'list' | 'calendar';
const TABS: { id: Tab; label: string }[] = [
  { id: 'list', label: 'Lista' },
  { id: 'calendar', label: 'Kalendarz' },
];

export function MyReservationPanel({ onClose }: { onClose: () => void }) {
  const { error, refresh } = useReservations();
  const [tab, setTab] = useState<Tab>('list');

  return (
    <GlassPanel className="relative flex max-h-[calc(100dvh-5rem)] w-panel flex-col gap-4 overflow-y-auto p-6 ">
      <button type="button" onClick={onClose} aria-label="Zamknij" className="absolute right-4 top-5 cursor-pointer">
        <X size={18} />
      </button>
      <h2 className="pr-8 text-title-sm font-regular uppercase">Moje rezerwacje</h2>
    
      <Tabs tabs={TABS} active={tab} onChange={setTab} />

      {error && (
        <p role="alert" className="text-sm text-danger">
          {error}{' '}
          <button type="button" onClick={refresh} className="font-semibold underline">Spróbuj ponownie</button>
        </p>
      )}

      {tab === 'list' ? <ReservationList /> : <ReservationCalendar />}
    </GlassPanel>
  );
}