import { ArrowLeft } from 'lucide-react';
import { pluralHours } from '../../lib/format';
import type { BestOption, Charger } from '../../api/types/types';
import { ResultCard } from './ResultCard';
import { WindowTab } from './WindowTab';

interface Props {
  hours: number;
  options: BestOption[];
  activeWindow?: BestOption;
  selectedChargerId?: number;
  onSelectWindow: (rank: number) => void;
  onSelectCharger: (charger: Charger) => void;
  onBack: () => void;
}

export function ResultPanel({ hours, options, activeWindow, selectedChargerId, onSelectWindow, onSelectCharger, onBack }: Props) {
  return (
    <div className="pointer-events-auto flex w-full flex-col items-center gap-2 text-center text-white md:max-h-full md:w-panel md:items-stretch md:gap-4 md:overflow-y-auto md:rounded-panel md:border md:border-panel-edge md:bg-solar-panel md:p-6 md:text-left md:shadow-panel">
      <button type="button" onClick={onBack} className="flex items-center gap-1 self-center text-xs md:gap-2 md:text-sm">
        <ArrowLeft size={14} /> Zmień czas
      </button>

      <h2 className="text-base font-bold uppercase leading-tight md:text-title-sm">
        Najlepsze terminy dla {hours} {pluralHours(hours)}
      </h2>

      <WindowTab options={options} activeRank={activeWindow?.rank} onSelect={onSelectWindow} />

      {/* wolne ładowarki tylko na laptopie, na telefonie wybiera się je pinem na mapie */}
      <div className="hidden md:flex md:flex-col md:gap-4">
        <h2 className="text-20 font-regular uppercase leading-tight">Wolne ładowarki:</h2>

        {activeWindow?.availableChargers.length === 0 && (
          <p className="text-white/80">Brak wolnych ładowarek w tym terminie.</p>
        )}

        {activeWindow?.availableChargers.map((c) => (
          <ResultCard
            key={c.id}
            charger={c}
            window={activeWindow}
            selected={c.id === selectedChargerId}
            onSelect={onSelectCharger}
          />
        ))}
      </div>
    </div>
  );
}