import { Bell } from 'lucide-react';

interface Props {
  active: boolean;
  selected: boolean;
}

export function ChargerPin({ active, selected }: Props) {
  return (
    <div className={`pin-anchor ${selected ? 'animate-pin-pop' : ''}`}>
      <span className={`pin-halo blur-glow ${active ? 'bg-primary/40' : 'bg-inactive/40'}`} />
      <span className={`pin ${active ? 'bg-primary' : 'bg-inactive'}`}>
        <Bell size={18} className="size-3.5 md:size-4.5" />
      </span>
    </div>
  );
}