export function EnergyBar({ clean }: { clean: number }) {
  return (
    <div
      role="img"
      aria-label={`Czysta energia: ${clean}%`}
      className="flex h-mix-bar w-14 flex-col overflow-hidden rounded-card" >
      <div className="bg-inactive" style={{ height: `${100 - clean}%` }} />
      <div className="flex-1 bg-energy" />
    </div>
  );
}