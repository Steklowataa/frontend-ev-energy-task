import { useState } from 'react';
import { CalendarDays, ChevronLeft, ChevronRight } from 'lucide-react';
import { todayLondon } from '../../lib/format';

interface Props {
  value: string; // YYYY-MM-DD
  onChange: (date: string) => void;
}

const WEEKDAYS = ['Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'So', 'Nd'];
const monthTitle = new Intl.DateTimeFormat('pl-PL', { month: 'long', year: 'numeric', timeZone: 'UTC' });
const fullDate = new Intl.DateTimeFormat('pl-PL', {
  weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
});

const pad = (n: number) => String(n).padStart(2, '0');
const toIso = (year: number, month: number, day: number) => `${year}-${pad(month + 1)}-${pad(day)}`;

const navButton = 'grid size-6 place-items-center rounded-full transition hover:bg-white/15 disabled:opacity-30';

export function DatePicker({ value, onChange }: Props) {
  const today = todayLondon();
  const [open, setOpen] = useState(false);
  const [year, month] = value.split('-').map(Number);
  const [view, setView] = useState({ year, month: month - 1 });

  const shift = (delta: number) =>
    setView((v) => {
      const d = new Date(Date.UTC(v.year, v.month + delta, 1));
      return { year: d.getUTCFullYear(), month: d.getUTCMonth() };
    });

  const firstWeekday = (new Date(Date.UTC(view.year, view.month, 1)).getUTCDay() + 6) % 7; // poniedziałek = 0
  const daysInMonth = new Date(Date.UTC(view.year, view.month + 1, 0)).getUTCDate();
  const cells = [...Array<null>(firstWeekday).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];
  const isCurrentMonth = `${view.year}-${pad(view.month + 1)}` <= today.slice(0, 7);

  return (
    <div className="flex flex-col gap-2">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex items-center justify-between rounded-field border border-panel-edge bg-white/5 px-3 py-2 text-left text-sm font-semibold capitalize transition hover:bg-white/15"
      >
        {fullDate.format(new Date(`${value}T00:00:00Z`))}
        <CalendarDays size={16} />
      </button>

      {open && (
        <div className="mx-auto w-full max-w-64 rounded-card border border-panel-edge bg-white/10 p-2">
          <div className="mb-1 flex items-center justify-between">
            <button type="button" aria-label="Poprzedni miesiąc" className={navButton} disabled={isCurrentMonth} onClick={() => shift(-1)}>
              <ChevronLeft size={14} />
            </button>
            <span className="text-xs font-semibold capitalize">
              {monthTitle.format(new Date(Date.UTC(view.year, view.month, 1)))}
            </span>
            <button type="button" aria-label="Następny miesiąc" className={navButton} onClick={() => shift(1)}>
              <ChevronRight size={14} />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-0.5 text-center text-xs">
            {WEEKDAYS.map((w) => (
              <span key={w} className="py-0.5 text-[10px] text-white/60">{w}</span>
            ))}

            {cells.map((day, i) => {
              if (day === null) return <span key={`empty-${i}`} />;
              const iso = toIso(view.year, view.month, day);
              const selected = iso === value;
              return (
                <button
                  key={iso}
                  type="button"
                  disabled={iso < today}
                  onClick={() => {
                    onChange(iso);
                    setOpen(false);
                  }}
                  className={`h-7 rounded-full transition disabled:opacity-25 ${
                    selected ? 'bg-white font-semibold text-primary' : 'hover:bg-white/20'
                  } ${iso === today && !selected ? 'ring-1 ring-white/70' : ''}`}
                >
                  {day}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}