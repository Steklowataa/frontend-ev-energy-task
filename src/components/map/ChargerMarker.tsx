import { useMemo } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { divIcon } from 'leaflet';
import { Marker } from 'react-leaflet';
import type { Charger } from '../../api/types/types';
import { ChargerPin } from './ChargerPin';
import type { Marker as LeafletMarker } from 'leaflet';

interface Props {
  charger: Charger;
  active: boolean;
  selected: boolean;
  onSelect: (charger: Charger) => void;
  index: number;
}

export function ChargerMarker({
  charger,
  active,
  selected,
  onSelect,
  index,
}: Props) {
  const icon = useMemo(
    () =>
      divIcon({
        html: renderToStaticMarkup(
          <ChargerPin active={active} selected={selected} />
        ),
        className: '',
        iconSize: [0, 0],
      }),
    [active, selected]
  );

  return (
    <Marker
      position={[charger.latitude, charger.longitude]}
      icon={icon}
      zIndexOffset={selected ? 1000 : 0}
      eventHandlers={{
        click: () => active && onSelect(charger),
        add: (e) => {
          const el = (e.target as LeafletMarker).getElement();
          if (!el) return;

          el.style.setProperty('--marker-delay', `${index * 80}ms`);
          el.classList.add('animate-marker-in');
        },
      }}
    />
  );
}