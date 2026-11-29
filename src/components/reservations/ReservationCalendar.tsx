import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useReservations } from '../../hooks/useReservationProvider';
import { daysCovered } from '../../lib/reservation';
import { todayLondon } from '../../lib/format';
import type { Reservation } from '../../api/types/types';
import { ReservationItem } from './ReservationItem';

const WEEKDAYS = ['Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'So', 'Nd'];
const monthTitle = new Intl.DateTimeFormat('pl-PL', { month: 'long', year: 'numeric', timeZone: 'UTC' });
const pad = (n: number) => String(n).padStart(2, '0');
const navButton = 'grid size-6 place-items-center rounded-full transition hover:bg-white/15';

export function ReservationCalendar() {
  const { items } = useReservations();
  const today = todayLondon();
  const [selected, setSelected] = useState(today);
  const [view, setView] = useState(() => ({ year: +today.slice(0, 4), month: +today.slice(5, 7) - 1 }));

  const byDay = useMemo(() => {
    const map = new Map<string, Reservation[]>();
    items
      .filter((r) => !r.cancelled)
      .forEach((r) => daysCovered(r).forEach((d) => map.set(d, [...(map.get(d) ?? []), r])));
    return map;
  }, [items]);

  const shift = (delta: number) =>
    setView((v) => {
      const d = new Date(Date.UTC(v.year, v.month + delta, 1));
      return { year: d.getUTCFullYear(), month: d.getUTCMonth() };
    });

  const firstWeekday = (new Date(Date.UTC(view.year, view.month, 1)).getUTCDay() + 6) % 7;
  const daysInMonth = new Date(Date.UTC(view.year, view.month + 1, 0)).getUTCDate();
  const cells = [...Array<null>(firstWeekday).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];
  const dayReservations = (byDay.get(selected) ?? []).sort((a, b) => Date.parse(a.from) - Date.parse(b.from));

  return (
    <div className="flex flex-col gap-2">
      <div className="mx-auto w-full max-w-64 rounded-card border border-panel-edge bg-white/10 p-2">
        <div className="mb-1 flex items-center justify-between">
          <button type="button" aria-label="Poprzedni miesiąc" className={navButton} onClick={() => shift(-1)}>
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
            const iso = `${view.year}-${pad(view.month + 1)}-${pad(day)}`;
            const isSelected = iso === selected;
            const count = byDay.get(iso)?.length ?? 0;
            return (
              <button
                key={iso}
                type="button"
                onClick={() => setSelected(iso)}
                className={`relative h-7 rounded-full transition ${
                  isSelected ? 'bg-white font-semibold text-primary' : 'hover:bg-white/20'
                } ${iso === today && !isSelected ? 'ring-1 ring-white/70' : ''}`}
              >
                {day}
                {count > 0 && (
                  <span
                    className={`absolute bottom-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full ${
                      isSelected ? 'bg-primary' : 'bg-success'
                    }`}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {dayReservations.length === 0 ? (
        <p className="text-sm text-white/80">Brak rezerwacji tego dnia.</p>
      ) : (
        dayReservations.map((r) => <ReservationItem key={r.id} reservation={r} />)
      )}
    </div>
  );
}