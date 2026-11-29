import { useReservations } from '../../hooks/useReservationProvider';
import { canCancel } from '../../lib/reservation';
import { ExpandableSection } from './ExpandableSection';
import { ReservationItem } from './ReservationItem';

const PREVIEW_COUNT = 2;

export function ReservationList() {
  const { items, loading } = useReservations();

  if (loading) return <p className="text-sm text-white/80">Ładowanie…</p>;
  if (items.length === 0) return <p className="text-sm text-white/80">Nie masz jeszcze żadnych rezerwacji.</p>;

  const upcoming = items.filter(canCancel).sort((a, b) => Date.parse(a.from) - Date.parse(b.from));
  const history = items.filter((r) => !canCancel(r));

  const preview = upcoming.slice(0, PREVIEW_COUNT);
  const rest = upcoming.slice(PREVIEW_COUNT);

  return (
    <div className="flex flex-col gap-3">
      {upcoming.length === 0 && <p className="text-sm text-white/80">Brak nadchodzących rezerwacji.</p>}

      {preview.map((r) => (
        <ReservationItem key={r.id} reservation={r} />
      ))}

      <ExpandableSection label="Pokaż wszystkie" items={rest} />
      <ExpandableSection label="Pokaż historię" items={history} />
    </div>
  );
}