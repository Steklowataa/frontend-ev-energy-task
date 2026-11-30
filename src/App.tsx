import { useMemo, useState } from 'react'
import { ReservationCard } from './components/reservations/ReservationCard'
import { ChargerMarker } from './components/map/ChargerMarker'
import { MapView } from './components/map/MapView'
import { ResultPanel } from './components/result/ResultPanel'
import { SearchPanel } from './components/search/SearchPanel'
import { useBestOptions } from './hooks/useBestOptions'
import { useCharger } from './hooks/useCharger'
import type { Charger } from './api/types/types'
import { ManualReservationPanel } from "./components/reservations/ManualReservationPanel"
import { MyReservationPanel } from "./components/reservations/MyReservationPanel"
import { MyReservationButton} from "./components/reservations/MyReservationButton"
import {Header } from "./components/ui/Header"
import { ClickAway } from "./components/ui/ClickAway"
import { FocusArea } from './components/map/FocusArea'
import { HeroSection } from './components/home/HeroSection'
import { MAP_SECTION_ID } from './lib/config'
import { scrollToSection } from './lib/scroll'

export default function App() {
  const { chargers } = useCharger()
  const { options, loading, error, search, reset } = useBestOptions()
  const [hours, setHours] = useState(0)
  const [windowRank, setWindowRank] = useState<number | null>(null)
  const [chargerId, setChargerId] = useState<number | null>(null)
  const [showReservations, setShowReservations] = useState(false)

  const activeWindow = options?.find((o) => o.rank === windowRank)
  const selectedCharger = chargers.find((c) => c.id === chargerId)

  const activeIds = useMemo(
    () => (activeWindow ? new Set(activeWindow.availableChargers.map((c) => c.id)) : null),
    [activeWindow],
  )

  const handleSearch = async (value: number) => {
    setHours(value)
    setChargerId(null)
    const result = await search(value)
    setWindowRank(result?.[0]?.rank ?? null) 
  };

  const handleSelectWindow = (rank: number) => {
    setWindowRank(rank)
    const free = options?.find((o) => o.rank === rank)?.availableChargers ?? []
    if (!free.some((c) => c.id === chargerId)) setChargerId(null)
  }

  const handleBack = () => {
    reset()
    setWindowRank(null)
    setChargerId(null)
  }


    const toggleReservations = () => {
    setShowReservations((open) => !open);
    setChargerId(null); // otwarcie rezerwacji zamyka formularz i kartę ładowarki
  };

  const handleSelectCharger = (charger: Charger) => {
    setShowReservations(false); // wybór ładowarki zamyka "Moje rezerwacje"
    setChargerId(charger.id);
  };

  const closePanels = () => {
    setChargerId(null);
    setShowReservations(false);
  };

 return (
  <main className="relative overflow-x-clip">
    <Header>
      <MyReservationButton onClick={toggleReservations} />
    </Header>

    <HeroSection onGoToMap={() => scrollToSection(MAP_SECTION_ID)} />

    <section id={MAP_SECTION_ID} className="relative h-dvh overflow-hidden">
      <MapView flyTarget={selectedCharger} onBackgroundClick={closePanels}>
        <FocusArea chargers={chargers} />
        {chargers.map((c) => (
          <ChargerMarker
            key={c.id}
            charger={c}
            active={!activeIds || activeIds.has(c.id)}
            selected={c.id === chargerId}
            onSelect={handleSelectCharger} />
        ))}
      </MapView>

      <div className="pointer-events-none absolute inset-0 z-overlay flex gap-8 p-10">
      <div className="mt-10 flex max-h-full self-start">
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
        {selectedCharger && options && (
          <ClickAway className="self-end translate-y-10" onClickAway={() => setChargerId(null)}>
            <ReservationCard
              key={`${selectedCharger.id}-${activeWindow?.rank ?? 'none'}`}
              charger={selectedCharger}
              option={activeWindow}
              hours={hours}
            />
          </ClickAway>
        )}

        {selectedCharger && !options && (
          <ClickAway className="ml-auto self-center -translate-y-12" onClickAway={() => setChargerId(null)}>
            <ManualReservationPanel charger={selectedCharger} onClose={() => setChargerId(null)} />
          </ClickAway>
        )}
      </div>
    </section>

    {showReservations && (
      <ClickAway
        className="pointer-events-none fixed bottom-10 right-10 top-24 z-overlay flex items-start"
        onClickAway={() => setShowReservations(false)}>
        <MyReservationPanel onClose={() => setShowReservations(false)} />
      </ClickAway>
    )}
  </main>
);
}