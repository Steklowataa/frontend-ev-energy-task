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
      className={`flex w-full cursor-pointer justify-between gap-2 rounded-card border bg-surface p-3 text-ink transition md:gap-4 md:p-4 ${
        selected ? 'border-primary ring-2 ring-primary' : 'border-panel-edge'
      }`}>
      <div className="flex min-w-0 flex-col gap-0.5 text-left md:gap-1">
        <p className="text-[11px] md:text-xs">{formatRange(window.from, window.to)}</p>
        <h3 className="truncate text-sm font-semibold md:text-lg">{charger.name}</h3>
        <p className="text-xs text-muted md:text-sm">Tempo ładowania: {charger.speed} kW</p>
        <p className="mt-1 text-[11px] font-semibold md:mt-2 md:text-xs">{charger.location}</p>
      </div>
      <div className="flex shrink-0 flex-col items-end justify-between">
        <CleanEnergyBadge percent={window.cleanEnergyPercent} />
        <DirectionButton charger={charger} />
      </div>
    </article>
  );
}