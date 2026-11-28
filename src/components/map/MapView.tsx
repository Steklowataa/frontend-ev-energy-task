import { useEffect, type ReactNode } from 'react';
import { MapContainer, TileLayer, ZoomControl, useMap, useMapEvents } from 'react-leaflet';
import { MAP_CENTER, MAP_ZOOM, TILE_ATTRIBUTION, TILE_URL } from '../../lib/config';

interface Target {
  latitude: number;
  longitude: number;
}

interface Props {
  children: ReactNode;
  flyTarget?: Target;
  onBackgroundClick: () => void;
}

function BackgroundClick({ onClick }: { onClick: () => void }) {
  useMapEvents({ click: onClick });
  return null;
}

function FlyTo({ target }: { target?: Target }) {
  const map = useMap();
  const lat = target?.latitude;
  const lng = target?.longitude;

  useEffect(() => {
    if (lat !== undefined && lng !== undefined) {
      map.flyTo([lat, lng], Math.max(map.getZoom(), 14), { duration: 0.6 });
    }
  }, [lat, lng, map]);

  return null;
}

export function MapView({ children, flyTarget, onBackgroundClick }: Props) {
  return (
    <MapContainer center={MAP_CENTER} zoom={MAP_ZOOM} zoomControl={false} className="absolute inset-0 size-full">
      <TileLayer url={TILE_URL} attribution={TILE_ATTRIBUTION} />
      <ZoomControl position="bottomright" />
      <BackgroundClick onClick={onBackgroundClick} />
      <FlyTo target={flyTarget} />
      {children}
    </MapContainer>
  );
}