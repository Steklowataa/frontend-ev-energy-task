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

    const cluster = findDensestCluster(chargers, CLUSTER_RADIUS_KM);
    map.fitBounds(
      cluster.map((c) => [c.latitude, c.longitude] as [number, number]),
      { paddingTopLeft: INITIAL_FOCUS_PADDING, paddingBottomRight: [60, 60], maxZoom: 14 },
    );
  }, [chargers, map]);

  return null;
}