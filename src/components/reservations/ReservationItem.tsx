import { useState } from 'react';
import { errorMessage } from '../../api/client';
import type { Reservation } from '../../api/types/types';
import { useReservations } from '../../hooks/useReservationProvider';
import { formatRange } from '../../lib/format';
import { canCancel, getStatus } from '../../lib/reservation';
import { StatusBadge } from './StatusBadge';

export function ReservationItem({ reservation }: { reservation: Reservation }) {
  const { cancel } = useReservations();
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCancel = async () => {
    setBusy(true);
    setError(null);
    try {
      await cancel(reservation.id);
    } catch (e) {
      setError(errorMessage(e));
      setConfirming(false);
    } finally {
      setBusy(false);
    }
  };

  return (
    <article className="flex flex-col gap-2 rounded-card bg-surface p-4 text-ink">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="font-semibold">{reservation.chargerName}</h3>
          <p className="text-xs text-muted">{reservation.chargerLocation}</p>
        </div>
        <StatusBadge status={getStatus(reservation)} />
      </div>

      <p className="text-sm">{formatRange(reservation.from, reservation.to)}</p>

      {canCancel(reservation) &&
        (confirming ? (
          <div className="flex items-center gap-2 text-sm">
            <span>Na pewno anulować?</span>
            <button type="button" disabled={busy} onClick={handleCancel} className="font-semibold text-primary disabled:opacity-50">
              {busy ? 'Anuluję…' : 'Tak'}
            </button>
            <button type="button" disabled={busy} onClick={() => setConfirming(false)} className="text-muted">
              Nie
            </button>
          </div>
        ) : (
          <button type="button" onClick={() => setConfirming(true)} className="self-start text-sm font-semibold text-primary">
            Anuluj rezerwację
          </button>
        ))}

      {error && <p role="alert" className="text-xs text-red-600">{error}</p>}
    </article>
  );
}