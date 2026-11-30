import { Bell } from 'lucide-react';
import { useReservations } from '../../hooks/useReservationProvider';
import { canCancel } from '../../lib/reservation';

export function MyReservationButton({ onClick }: { onClick: () => void }) {
  const { items } = useReservations();
  const count = items.filter(canCancel).length;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Moje rezerwacje"
      className="relative flex size-11 items-center justify-center gap-2 rounded-button bg-button text-sm font-medium text-white transition hover:brightness-110 md:size-auto md:px-4 md:py-2.5">
      <span aria-hidden className="text-xl leading-none md:hidden">
        <Bell size={19}/>
      </span>
      <span className="hidden md:inline">Moje rezerwacje</span>
      {count > 0 && (
        <span className="absolute -right-1 -top-1 rounded-full bg-white px-1.5 text-xs font-semibold text-primary md:static md:px-2">
          {count}
        </span>
      )}
    </button>
  );
}