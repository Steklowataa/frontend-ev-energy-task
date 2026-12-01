import { useState } from 'react';
import { CalendarDays } from 'lucide-react';
import { todayLondon } from '../../lib/format';
import { MonthGrid, type MonthView } from '../ui/MonthGrid';

interface Props {
  date: string; // YYYY-MM-DD
  onChange: (date: string) => void;
}

const fullDate = new Intl.DateTimeFormat('pl-PL', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

const pad = (n: number) => String(n).padStart(2, '0');

export function DatePicker({ date, onChange }: Props) {
  const today = todayLondon();
  const [open, setOpen] = useState(false);
  const [year, month] = date.split('-').map(Number);
  const [view, setView] = useState<MonthView>({ year, month: month - 1 });

  const shift = (delta: number) =>
    setView((v) => {
      const d = new Date(Date.UTC(v.year, v.month + delta, 1));
      return { year: d.getUTCFullYear(), month: d.getUTCMonth() };
    });

  const isCurrentMonth = `${view.year}-${pad(view.month + 1)}` <= today.slice(0, 7);

  return (
    <div className="flex flex-col gap-2">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex items-center justify-between rounded-field border border-panel-edge bg-white/5 px-3 py-2 text-left text-sm font-semibold capitalize transition hover:bg-white/15" >
        {fullDate.format(new Date(`${date}T00:00:00Z`))}
        <CalendarDays size={16} />
      </button>

      {open && (
        <MonthGrid
          view={view}
          selectedIso={date}
          todayIso={today}
          disablePrev={isCurrentMonth}
          isDayDisabled={(iso) => iso < today}
          onShift={shift}
          onSelectDay={(iso) => {
            onChange(iso);
            setOpen(false);
          }}
        />
      )}
    </div>
  );
}