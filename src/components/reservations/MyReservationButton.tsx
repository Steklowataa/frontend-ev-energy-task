import { CalendarCheck } from 'lucide-react';
import { useReservations } from '../../hooks/useReservationProvider';
import { canCancel } from '../../lib/reservation';

export function MyReservationButton({ onClick }: { onClick: () => void }) {
  const { items } = useReservations();
  const count = items.filter(canCancel).length;

  return (
    <button
      type="button"
      onClick={onClick}
      className="pointer-events-auto cursor-pointer flex items-center gap-2 rounded-button bg-button px-4 py-2.5 text-sm font-regular text-white transition hover:brightness-110">
      Moje rezerwacje
      {count > 0 && <span className="rounded-full bg-white px-2 text-xs font-semibold text-primary">{count}</span>}
    </button>
  );
}