import { useReservation } from '../../hooks/useReservation';
import { formatRange } from '../../lib/format';
import type { Selection } from '../../api/types/types';
import { DirectionButton } from '../result/DirectionButton';
import { Button } from '../ui/Button';
import { GlassPanel } from '../ui/GlassPanel';

interface Props extends Selection {
  hours: number;
}

export function ReservationCard({ charger, option, hours }: Props) {
  const { status, error, reserve } = useReservation();

  const handleReserve = () => {
    if (option) reserve({ chargerId: charger.id, from: option.from, hours });
  };

  return (
    <GlassPanel className="relative flex w-booking flex-col items-center gap-3 p-5 text-center ">
      <DirectionButton charger={charger} className="absolute right-4 top-4" />

      <h3 className="text-xl font-semibold">{charger.name}</h3>
      {option && <p className="text-sm text-white/80">{formatRange(option.from, option.to)}</p>}
      <p className="text-sm font-semibold">{charger.location}</p>

      {status === 'success' ? (
        <p className="font-semibold text-success">Zarezerwowano ✓</p>
      ) : (
        <Button onClick={handleReserve} disabled={!option || status === 'loading'}>
          {status === 'loading' ? 'Rezerwuję…' : 'Zarezerwuj'}
        </Button>
      )}

      {!option && <p className="text-xs text-white/70">Wyszukaj termin, aby zarezerwować</p>}
      {error && <p className="text-xs text-danger">{error}</p>}
    </GlassPanel>
  );
}