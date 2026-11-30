import { useEffect, useState, type CSSProperties } from 'react';

export function EnergyBar({ clean }: { clean: number }) {
  const [grown, setGrown] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setGrown(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <div
      role="img"
      aria-label={`Czysta energia: ${clean}%`}
      style={{ '--fill': grown ? `${clean}%` : '0%' } as CSSProperties}
      className="relative h-3 w-full overflow-hidden rounded-full bg-inactive md:h-mix-bar md:w-14 md:rounded-card">
      <div className="absolute left-0 top-0 h-full w-(--fill) bg-energy transition-[width,height] delay-300 duration-1000 ease-out motion-reduce:transition-none md:bottom-0 md:top-auto md:h-(--fill) md:w-full" />
    </div>
  );
}