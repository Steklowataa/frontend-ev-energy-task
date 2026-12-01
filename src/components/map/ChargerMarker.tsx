import { useMemo } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { divIcon, type Marker as LeafletMarker } from 'leaflet';
import { Marker } from 'react-leaflet';
import type { Charger } from '../../api/types/types';
import { CHARGER_MARKER_STAGGER_MS } from '../../lib/config';
import { ChargerPin } from './ChargerPin';

interface Props {
  charger: Charger;
  active: boolean;
  selected: boolean;
  onSelect: (charger: Charger) => void;
  index: number;
}

export function ChargerMarker({ charger, active, selected, onSelect, index}: Props) {
  const icon = useMemo( () => divIcon({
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

          el.style.setProperty('--marker-delay', `${index * CHARGER_MARKER_STAGGER_MS}ms`);
          el.classList.add('animate-marker-in');
        },
      }}
    />
  );
}