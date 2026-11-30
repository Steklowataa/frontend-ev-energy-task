import type { CSSProperties } from 'react';

export function EnergyBar({ clean }: { clean: number }) {
  return (
    <div
      role="img"
      aria-label={`Czysta energia: ${clean}%`}
      style={{ '--rest': `${100 - clean}%` } as CSSProperties}
      className="flex h-3 w-full flex-row-reverse overflow-hidden rounded-full md:h-mix-bar md:w-14 md:flex-col md:rounded-card" >
      <div className="w-(--rest) bg-inactive md:h-(--rest) md:w-full" />
      <div className="flex-1 bg-energy" />
    </div>
  );
}