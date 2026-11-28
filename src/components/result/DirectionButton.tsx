import { CornerUpRight } from 'lucide-react';
import { googleMapsUrl } from '../../lib/map';
import type { Charger } from '../../api/types/types';

interface Props {
  charger: Charger;
  className?: string;
}

export function DirectionButton({ charger, className = '' }: Props) {
  return (
    <a
      href={googleMapsUrl(charger)}
      target="_blank"
      rel="noreferrer"
      aria-label="Otwórz w Google Maps"
      onClick={(e) => e.stopPropagation()}
      className={`grid size-9 place-items-center rounded-full bg-primary text-white transition hover:brightness-110 ${className}`}>
      <CornerUpRight size={18} />
    </a>
  );
}