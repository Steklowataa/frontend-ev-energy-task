import { formatRange } from '../../lib/format';
import type { BestOption } from '../../api/types/types';

interface Props {
  options: BestOption[];
  activeRank?: number;
  onSelect: (rank: number) => void;
}

export function WindowTab({ options, activeRank, onSelect }: Props) {
  return (
    <div className="flex flex-col gap-2">
      {options.map((o) => (
        <button
          key={o.rank}
          type="button"
          onClick={() => onSelect(o.rank)}
          className={`flex items-center justify-between rounded-card border px-4 py-2 text-left text-sm transition ${
            o.rank === activeRank ? 'border-white border-2  bg-[#9BE7B0]/80 font-semibold' : 'border-panel-edge bg-[#9BE7B0]/30 hover:bg-[#9BE7B0]/55'}`}>
          <span>
            {o.rank}. {formatRange(o.from, o.to)}
          </span>
          <span>{Math.round(o.cleanEnergyPercent)}%</span>
        </button>
      ))}
    </div>
  );
}