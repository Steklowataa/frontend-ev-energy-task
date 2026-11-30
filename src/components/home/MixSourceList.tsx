import type { EnergySource } from '../../api/types/types';
import { formatPercent, fuelLabel, isClean } from '../../lib/energy';

interface Props {
  title: string;
  sources: EnergySource[];
}

export function MixSourceList({ title, sources }: Props) {
  return (
    <div role="dialog" className="absolute right-0 top-8 z-50 z-120 w-64 max-w-[calc(100vw-2rem)] rounded-card bg-surface p-4 text-ink shadow-panel md:left-0 md:right-auto">
      <h4 className="mb-2 text-[16px] font-md">Źródła energii: {title.toLowerCase()}</h4>

      <ul className="flex flex-col gap-1.5 text-xs">
        {sources.map((s) => (
          <li key={s.fuel} className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <span className={`size-2 rounded-full ${isClean(s.fuel) ? 'bg-energy' : 'bg-inactive'}`} />
              {fuelLabel(s.fuel)}
            </span>
            <span className="font-semibold">{formatPercent(s.perc)}</span>
          </li>
        ))}
      </ul>

      <p className="mt-3 flex items-center gap-2 text-xs text-muted">
        <span className="size-2 rounded-full bg-energy" /> odnawialna energia
        <span className="size-2 rounded-full bg-inactive" /> nie odnawialna
      </p>
    </div>
  );
}