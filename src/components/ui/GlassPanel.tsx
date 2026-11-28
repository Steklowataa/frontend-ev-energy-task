import type { HTMLAttributes } from 'react';

export function GlassPanel({ className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`pointer-events-auto rounded-panel border border-panel-edge bg-solar-panel text-white shadow-panel ${className}`}
      {...props}
    />
  );
}