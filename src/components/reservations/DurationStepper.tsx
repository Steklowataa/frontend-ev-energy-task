import { Minus, Plus } from 'lucide-react';
import { HOURS_RANGE } from '../../lib/config';

interface Props {
  value: number;
  onChange: (hours: number) => void;
}

const stepButton =
  'grid size-9 place-items-center rounded-button border border-panel-edge bg-white/5 transition hover:bg-white/15 disabled:opacity-30';

export function DurationStepper({ value, onChange }: Props) {
  const { min, max } = HOURS_RANGE;

  return (
    <div className="flex items-center gap-4">
      <button type="button" aria-label="Krócej" className={stepButton} disabled={value <= min} onClick={() => onChange(value - 1)}>
        <Minus size={16} />
      </button>
      <span className="min-w-20 text-center font-semibold">{value} godz.</span>
      <button type="button" aria-label="Dłużej" className={stepButton} disabled={value >= max} onClick={() => onChange(value + 1)}>
        <Plus size={16} />
      </button>
    </div>
  );
}