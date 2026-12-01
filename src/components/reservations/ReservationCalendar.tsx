import { useMemo, useState } from 'react';
import { useReservations } from '../../hooks/useReservationProvider';
import { daysCovered } from '../../lib/reservation';
import { todayLondon } from '../../lib/format';
import type { Reservation } from '../../api/types/types';
import { MonthGrid, type MonthView } from '../ui/MonthGrid';
import { ReservationItem } from './ReservationItem';

export function ReservationCalendar() {
  const { items } = useReservations();
  const today = todayLondon();
  const [selected, setSelected] = useState(today);
  const [view, setView] = useState<MonthView>(() => ({ year: +today.slice(0, 4), month: +today.slice(5, 7) - 1, }));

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
    })

  const dayReservations = (byDay.get(selected) ?? []).sort( (a, b) => Date.parse(a.from) - Date.parse(b.from))

  return (
    <div className="flex flex-col gap-2">
      <MonthGrid
        view={view}
        selectedIso={selected}
        todayIso={today}
        onShift={shift}
        onSelectDay={setSelected}
        renderDayIndicator={(iso, isSelected) => {
          const count = byDay.get(iso)?.length ?? 0;
          if (count === 0) return null;
          return (
            <span
              className={`absolute bottom-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full ${
                isSelected ? 'bg-primary' : 'bg-success' }`}/>
        );
        }}
      />

      {dayReservations.length === 0 ? (
        <p className="text-sm text-white/80">Brak rezerwacji tego dnia.</p>
      ) : (
        dayReservations.map((r) => <ReservationItem key={r.id} reservation={r} />)
      )}
    </div>
  );
}