import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { Reservation } from '../../api/types/types';
import { ReservationItem } from './ReservationItem';

interface Props {
  label: string;
  items: Reservation[];
}

export function ExpandableSection({ label, items }: Props) {
  const [open, setOpen] = useState(false);

  if (items.length === 0) return null;

  return (
    <section className="flex flex-col gap-2">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex items-center justify-between rounded-button border border-white/60  bg-panel-edge px-4 py-2 text-sm font-regular transition hover:bg-white/15">
        {label} ({items.length})
        <ChevronDown size={16} className={`transition ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && items.map((r) => <ReservationItem key={r.id} reservation={r} />)}
    </section>
  );
}