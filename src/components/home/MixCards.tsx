import { useGenerationMix } from '../../hooks/useGenerationMix';
import { MIX_CARD_STAGGER_MS } from '../../lib/config';
import { DAY_LABELS } from '../../lib/energy';
import { Button } from '../ui/Button';
import { GlassPanel } from '../ui/GlassPanel';
import { DayMixCard } from './DayMixCard';
import { SkeletonDayMixCard } from './SkeletonDayMixCard';

const GRID = 'flex w-full flex-col items-center gap-3 md:w-auto md:flex-row md:items-stretch md:gap-2 md:grid-cols-3';

export function MixCards() {
  const { days, loading, error, reload } = useGenerationMix();

  if (loading) {
    return (
      <div className={GRID}>
        {DAY_LABELS.map((label) => (
          <SkeletonDayMixCard key={label} />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <GlassPanel className="flex flex-col items-center gap-3 p-6 text-center">
        <p role="alert" className="text-sm">{error}</p>
        <Button onClick={reload}>Spróbuj ponownie</Button>
      </GlassPanel>
    );
  }

  return (
    <div className={GRID}>
      {days.map((mix, i) => (
        <div
          key={mix.date}
          className="relative w-full animate-fade-up md:w-auto"
          style={{ zIndex: days.length - i, animationDelay: `${i * MIX_CARD_STAGGER_MS}ms` }}>
          <DayMixCard label={DAY_LABELS[i] ?? mix.date} mix={mix} />
        </div>
      ))}
    </div>
  );
}