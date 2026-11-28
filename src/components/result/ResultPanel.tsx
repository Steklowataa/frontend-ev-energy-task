import { ArrowLeft } from 'lucide-react';
import { pluralHours } from '../../lib/format';
import type { BestOption, Charger } from '../../api/types/types';
import { GlassPanel } from '../ui/GlassPanel';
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
    <GlassPanel className="flex max-h-full w-panel flex-col gap-4 overflow-y-auto p-6">
      <button type="button" onClick={onBack} className="flex items-center gap-2 self-center text-sm">
        <ArrowLeft size={16} /> Zmień czas
      </button>

      <h2 className="text-title-sm font-bold uppercase leading-tight">
        Najlepsze terminy dla {hours} {pluralHours(hours)}
      </h2>

      <WindowTab options={options} activeRank={activeWindow?.rank} onSelect={onSelectWindow} />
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
    </GlassPanel>
  );
}