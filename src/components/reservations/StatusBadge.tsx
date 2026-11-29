import type { ReservationStatus } from '../../lib/reservation';

const BADGES: Record<ReservationStatus, { label: string; className: string }> = {
  upcoming: { label: 'Nadchodząca', className: 'bg-primary/15 text-primary' },
  active: { label: 'Trwa', className: 'bg-success/30 text-ink' },
  past: { label: 'Zakończona', className: 'bg-muted/20 text-muted' },
  cancelled: { label: 'Anulowana', className: 'bg-danger/40 text-ink' },
};

export function StatusBadge({ status }: { status: ReservationStatus }) {
  const { label, className } = BADGES[status];
  return <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${className}`}>{label}</span>;
}