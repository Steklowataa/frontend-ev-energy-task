import { useReservation } from '../../hooks/useReservation';
import { formatRange } from '../../lib/format';
import type { BestOption, Charger } from '../../api/types/types';
import { DirectionButton } from '../result/DirectionButton';
import { Button } from '../ui/Button';
import { GlassPanel } from '../ui/GlassPanel';

interface Props {
  charger: Charger;
  option?: BestOption;
  hours: number;
  onOpenManual?: () => void;
}

export function ReservationCard({ charger, option, hours, onOpenManual }: Props) {
  const { status, error, reserve } = useReservation();

  const handleReserve = () => {
    if (option) reserve({ chargerId: charger.id, from: option.from, hours });
    else onOpenManual?.();
  };

  return (
    <GlassPanel className="relative flex w-full flex-col items-center gap-1.5 p-3 text-center md:w-booking md:gap-3 md:p-5">
      <DirectionButton
        charger={charger}
        className="absolute right-2 top-2 origin-top-right scale-75 md:right-4 md:top-4 md:scale-100" />

      <h3 className="pr-7 text-sm font-semibold md:pr-0 md:text-xl">{charger.name}</h3>
      {option && <p className="text-[11px] text-white/80 md:text-sm">{formatRange(option.from, option.to)}</p>}
      <p className="text-[11px] font-semibold md:text-sm">{charger.location}</p>

      {status === 'success' ? (
        <p className="text-sm font-semibold text-success">Zarezerwowano ✓</p>
      ) : (
        <Button
          onClick={handleReserve}
          disabled={status === 'loading' || (!option && !onOpenManual)}
          className="w-full md:w-auto">
          {status === 'loading' ? 'Rezerwuję…' : 'Zarezerwuj'}
        </Button>
      )}

      {error && <p className="text-xs text-danger">{error}</p>}
    </GlassPanel>
  );
}