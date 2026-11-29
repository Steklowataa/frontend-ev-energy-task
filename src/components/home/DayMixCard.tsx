import type { DailyMix } from '../../api/types/types';
import { formatDayMonth } from '../../lib/format';
import { EnergyBar } from './EnergyBar';
import { MixInfo } from './MixInfo';

interface Props {
  label: string;
  mix: DailyMix;
}

export function DayMixCard({ label, mix }: Props) {
  const clean = Math.round(mix.cleanEnergyPercent);
  const rest = 100 - clean;

  return (
    <div className="relative z-0 flex h-[340px] w-[260px] flex-col items-center gap-4 rounded-[20px] border-2 border-white/40 bg-panel-edge/20 p-5 backdrop-blur-sm transition-[z-index] hover:z-20">
      <MixInfo mix={mix} title={label} className="absolute right-3 top-3" />

      <div className="text-center">
        <span className="block text-[30px] font-extrabold leading-6 text-energy">
          {clean}%
        </span>
        <span className="text-[16px] font-regular">Czysta energia</span>
      </div>

      <div className="flex items-stretch gap-3">
        <EnergyBar clean={clean} />
        <div className="flex flex-col justify-between text-xs">
          <span className="mt-5">Pozostałe {rest}%</span>
          <span className="mb-15">Czysta energia {clean}%</span>
        </div>
      </div>

      <footer className="text-center">
        <p className="font-semibold">{label}</p>
        <p className="text-sm text-white/80">{formatDayMonth(mix.date)}</p>
      </footer>
    </div>
  );
}