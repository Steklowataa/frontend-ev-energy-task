import { useMemo, useState } from 'react';
import { ReservationCard } from './components/reservations/ReservationCard';
import { ChargerMarker } from './components/map/ChargerMarker';
import { MapView } from './components/map/MapView';
import { ResultPanel } from './components/result/ResultPanel';
import { SearchPanel } from './components/search/SearchPanel';
import { useBestOptions } from './hooks/useBestOptions';
import { useCharger } from './hooks/useCharger';
import type { Charger } from './api/types/types';
import { ManualReservationPanel } from "./components/reservations/ManualReservationPanel"

export default function App() {
  const { chargers } = useCharger();
  const { options, loading, error, search, reset } = useBestOptions();
  const [hours, setHours] = useState(0);
  const [windowRank, setWindowRank] = useState<number | null>(null);
  const [chargerId, setChargerId] = useState<number | null>(null);

  const activeWindow = options?.find((o) => o.rank === windowRank);
  const selectedCharger = chargers.find((c) => c.id === chargerId);

  // po wyszukaniu aktywne są tylko ładowarki wolne w wybranym oknie
  const activeIds = useMemo(
    () => (activeWindow ? new Set(activeWindow.availableChargers.map((c) => c.id)) : null),
    [activeWindow],
  );

  const handleSearch = async (value: number) => {
    setHours(value);
    setChargerId(null);
    const result = await search(value);
    setWindowRank(result?.[0]?.rank ?? null); // domyślnie najlepsze okno
  };

  const handleSelectWindow = (rank: number) => {
    setWindowRank(rank);
    const free = options?.find((o) => o.rank === rank)?.availableChargers ?? [];
    if (!free.some((c) => c.id === chargerId)) setChargerId(null);
  };

  const handleBack = () => {
    reset();
    setWindowRank(null);
    setChargerId(null);
  };

  const handleSelectCharger = (charger: Charger) => setChargerId(charger.id);

  return (
    <main className="relative h-screen w-screen overflow-hidden">
      <MapView flyTarget={selectedCharger} onBackgroundClick={() => setChargerId(null)}>
        {chargers.map((c) => (
          <ChargerMarker
            key={c.id}
            charger={c}
            active={!activeIds || activeIds.has(c.id)}
            selected={c.id === chargerId}
            onSelect={handleSelectCharger}
          />
        ))}
      </MapView>

      <div className="pointer-events-none absolute inset-0 z-overlay flex gap-8 p-10">
        <div className="flex max-h-full self-start">
          {options ? (
            <ResultPanel
              hours={hours}
              options={options}
              activeWindow={activeWindow}
              selectedChargerId={chargerId ?? undefined}
              onSelectWindow={handleSelectWindow}
              onSelectCharger={handleSelectCharger}
              onBack={handleBack}
            />
          ) : (
            <SearchPanel loading={loading} error={error} onSearch={handleSearch} />
          )}
        </div>

          {selectedCharger &&
            (options ? (
              <div className="self-end">
                <ReservationCard
                  key={`${selectedCharger.id}-${activeWindow?.rank ?? 'none'}`}
                  charger={selectedCharger}
                  option={activeWindow}
                  hours={hours}
                />
              </div>
            ) : (
              <div className="ml-auto self-center -translate-y-12">
                <ManualReservationPanel key={selectedCharger.id} charger={selectedCharger} onClose={() => setChargerId(null)} />
              </div>
            ))}
      </div>
    </main>
    
  );
}