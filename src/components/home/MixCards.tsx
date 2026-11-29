import { useGenerationMix } from '../../hooks/useGenerationMix';
import { DAY_LABELS } from '../../lib/energy';
import { Button } from '../ui/Button';
import { GlassPanel } from '../ui/GlassPanel';
import { DayMixCard } from './DayMixCard';

const GRID = 'flex flex-row gap-2 md:grid-cols-3';

export function MixCards() {
  const { days, loading, error, reload } = useGenerationMix();

  if (loading) {
    return (
      <div className={GRID}>
        {DAY_LABELS.map((label) => (
          <GlassPanel key={label} className="h-80 animate-pulse" />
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
    <div className={GRID} >
      {days.map((mix, i) => (
        <DayMixCard key={mix.date} label={DAY_LABELS[i] ?? mix.date} mix={mix} />
      ))}
    </div>
  );
}