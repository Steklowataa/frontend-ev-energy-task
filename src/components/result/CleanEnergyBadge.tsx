export function CleanEnergyBadge({ percent }: { percent: number }) {
  return (
    <div className="flex flex-col items-end leading-none text-primary">
      <span className="text-xs font-semibold">OAZ</span>
      <span className="text-title-sm font-semibold">{Math.round(percent)}%</span>
    </div>
  );
}