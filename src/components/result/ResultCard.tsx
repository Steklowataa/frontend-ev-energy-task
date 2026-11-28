import { formatRange } from '../../lib/format';
import type { BestOption, Charger } from '../../api/types/types';
import { CleanEnergyBadge } from './CleanEnergyBadge';
import { DirectionButton } from './DirectionButton';

interface Props {
  charger: Charger;
  window: BestOption;
  selected: boolean;
  onSelect: (charger: Charger) => void;
}

export function ResultCard({ charger, window, selected, onSelect }: Props) {
  const select = () => onSelect(charger);

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={select}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && select()}
      className={`flex cursor-pointer justify-between gap-4 rounded-card border bg-surface p-4 text-ink transition ${
        selected ? 'border-primary ring-2 ring-primary' : 'border-panel-edge'
      }`}
    >
      <div className="flex min-w-0 flex-col gap-1">
        <p className="text-xs">{formatRange(window.from, window.to)}</p>
        <h3 className="text-lg font-semibold">{charger.name}</h3>
        <p className="text-sm text-muted">Tempo ładowania: {charger.speed} kW</p>
        <p className="mt-2 text-xs font-semibold">{charger.location}</p>
      </div>
      <div className="flex flex-col items-end justify-between">
        <CleanEnergyBadge percent={window.cleanEnergyPercent} />
        <DirectionButton charger={charger} />
      </div>
    </article>
  );
}