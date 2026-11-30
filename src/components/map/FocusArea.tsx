import { useEffect, useRef } from 'react';
import { useMap } from 'react-leaflet';
import { CLUSTER_RADIUS_KM, INITIAL_FOCUS_PADDING } from '../../lib/config';
import type { Charger } from '../../api/types/types';
import { findDensestCluster } from '../../lib/cluster';

export function FocusArea({ chargers }: { chargers: Charger[] }) {
  const map = useMap();
  const done = useRef(false);

  useEffect(() => {
    if (done.current || chargers.length === 0) return;
    done.current = true;

    const isMobile = window.matchMedia('(max-width: 767px)').matches;
    const cluster = findDensestCluster(chargers, CLUSTER_RADIUS_KM);
    const points = cluster.map((c) => [c.latitude, c.longitude] as [number, number]);

    map.invalidateSize(); // kontener flex-1 mógł jeszcze nie mieć finalnego rozmiaru
    map.fitBounds(
      points,
      isMobile
        ? { padding: [20, 20], maxZoom: 12 }
        : { paddingTopLeft: INITIAL_FOCUS_PADDING, paddingBottomRight: [60, 60], maxZoom: 14 },
    );
  }, [chargers, map]);

  return null;
}