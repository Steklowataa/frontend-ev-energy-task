import { Info } from 'lucide-react';
import type { DailyMix } from '../../api/types/types';
import { MixSourceList } from './MixSourceList';

interface Props {
  mix: DailyMix;
  title: string;
  className?: string;
}

export function MixInfo({ mix, title, className = '' }: Props) {
  const sources = [...mix.averageMix].sort((a, b) => b.perc - a.perc);

  return (
    <div className={`group ${className}`}>
      <button
        type="button"
        aria-label="Pokaż źródła energii"
        className="grid size-6 cursor-pointer place-items-center rounded-full border border-white/70 transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white">
        <Info size={14} />
      </button>

      <div className="invisible absolute right-0 top-2 z-50 translate-y-1 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 md:left-2 md:right-auto">
        <MixSourceList title={title} sources={sources} />
      </div>
    </div>
  );
}