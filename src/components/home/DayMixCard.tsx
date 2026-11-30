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
    <div className="relative flex w-full flex-col gap-2 rounded-[20px] border-2 border-white/40 bg-panel-edge/20 p-3 backdrop-blur-sm hover:z-30 focus-within:z-30 md:h-[340px] md:w-[260px] md:items-center md:gap-4 md:p-5">
      <MixInfo mix={mix} title={label} className="absolute right-3 top-3" />

      <footer className="order-1 md:order-3 md:mb-4 md:text-center">
        <p className="text-sm font-semibold md:text-base">{label}</p>
        <p className="text-xs text-white/80 md:text-sm">{formatDayMonth(mix.date)}</p>
      </footer>

      <div className="order-2 flex items-baseline gap-2 md:order-1 md:block md:text-center">
        <span className="block text-xl font-extrabold leading-none text-energy md:text-title">{clean}%</span>
        <span className="text-sm font-regular md:-mt-1 md:block md:text-[16px]">Czysta energia</span>
      </div>

      <div className="order-3 flex flex-col gap-1.5 md:order-2 md:flex-row md:items-stretch md:gap-3">
        <EnergyBar clean={clean} />
        <div className="flex flex-row-reverse justify-between text-[11px] md:flex-col md:text-xs">
          <span className="md:mt-5">Pozostałe {rest}%</span>
          <span className="md:mb-15">Czysta energia {clean}%</span>
        </div>
      </div>
    </div>
  );
}