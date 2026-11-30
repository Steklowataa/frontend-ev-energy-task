import { useMemo, useState } from 'react'
import { ReservationCard } from './components/reservations/ReservationCard'
import { ChargerMarker } from './components/map/ChargerMarker'
import { MapView } from './components/map/MapView'
import { ResultPanel } from './components/result/ResultPanel'
import { SearchPanel } from './components/search/SearchPanel'
import { useBestOptions } from './hooks/useBestOptions'
import { useCharger } from './hooks/useCharger'
import type { Charger } from './api/types/types'
import { ManualReservationPanel } from './components/reservations/ManualReservationPanel'
import { MyReservationPanel } from './components/reservations/MyReservationPanel'
import { MyReservationButton } from './components/reservations/MyReservationButton'
import { Header } from './components/ui/Header'
import { ClickAway } from './components/ui/ClickAway'
import { FocusArea } from './components/map/FocusArea'
import { HeroSection } from './components/home/HeroSection'
import { MAP_SECTION_ID } from './lib/config'
import { scrollToSection } from './lib/scroll'
import  { useMediaQuery }  from './hooks/useMediaQuery'
import { useLockBodyScroll } from './hooks/useLockBodyScroll'

export default function App() {
  const { chargers } = useCharger()
  const { options, loading, error, search, reset } = useBestOptions()
  const [hours, setHours] = useState(0)
  const [windowRank, setWindowRank] = useState<number | null>(null)
  const [chargerId, setChargerId] = useState<number | null>(null)
  const [showReservations, setShowReservations] = useState(false)
  const [manualOpen, setManualOpen] = useState(false)

  const isMobile = useMediaQuery('(max-width: 767px)')

  const activeWindow = options?.find((o) => o.rank === windowRank)
  const selectedCharger = chargers.find((c) => c.id === chargerId)

  // modal z formularzem (telefon) i panel rezerwacji na telefonie blokują przewijanie strony
  const modalOpen = isMobile && !!selectedCharger && manualOpen
  useLockBodyScroll(modalOpen || (isMobile && showReservations))

  const activeIds = useMemo(
    () => (activeWindow ? new Set(activeWindow.availableChargers.map((c) => c.id)) : null),
    [activeWindow],
  )

  const handleSearch = async (value: number) => {
    setHours(value)
    setChargerId(null)
    setManualOpen(false)
    const result = await search(value)
    setWindowRank(result?.[0]?.rank ?? null)
  }

  const handleSelectWindow = (rank: number) => {
    setWindowRank(rank)
    const free = options?.find((o) => o.rank === rank)?.availableChargers ?? []
    if (!free.some((c) => c.id === chargerId)) setChargerId(null)
  }

  const handleBack = () => {
    reset()
    setWindowRank(null)
    setChargerId(null)
    setManualOpen(false)
  }

  const toggleReservations = () => {
    setShowReservations((open) => !open)
    setChargerId(null) 
    setManualOpen(false)
  }

  const handleSelectCharger = (charger: Charger) => {
    setShowReservations(false) 
    setManualOpen(false)
    setChargerId(charger.id)
  }

  const closePanels = () => {
    setChargerId(null)
    setShowReservations(false)
    setManualOpen(false)
  }

  return (
    <main className="relative overflow-x-clip">
      <Header>
        <MyReservationButton onClick={toggleReservations} />
      </Header>

      <HeroSection onGoToMap={() => scrollToSection(MAP_SECTION_ID)} />

      <section
        id={MAP_SECTION_ID}
        className="relative flex min-h-dvh flex-col gap-3 bg-solar-section px-4 pb-4 pt-[4.5rem] md:block md:h-dvh md:min-h-0 md:overflow-hidden md:bg-transparent md:bg-none md:p-0">
        <div className="relative order-2 aspect-square w-full overflow-hidden rounded-card border border-panel-edge shadow-panel md:absolute md:inset-0 md:order-none md:aspect-auto md:w-auto md:rounded-none md:border-0 md:shadow-none">          <MapView flyTarget={selectedCharger} onBackgroundClick={closePanels}>
            <FocusArea chargers={chargers} />
            {chargers.map((c, i) => (
               <ChargerMarker
                  key={c.id}
                  charger={c}
                  index={i}
                  active={!activeIds || activeIds.has(c.id)}
                  selected={c.id === chargerId}
                  onSelect={handleSelectCharger}/>
            ))}
          </MapView>
          {isMobile && selectedCharger && !manualOpen && (
            <ClickAway className="absolute bottom-3 right-3 z-overlay w-56" onClickAway={() => setChargerId(null)}>
              <ReservationCard
                key={`${selectedCharger.id}-${activeWindow?.rank ?? 'none'}`}
                charger={selectedCharger}
                option={activeWindow}
                hours={hours}
                onOpenManual={() => setManualOpen(true)}
              />
            </ClickAway>
          )}
        </div>
        <div className="order-1 flex w-full flex-col gap-3 md:pointer-events-none md:absolute md:inset-0 md:z-overlay md:w-auto md:flex-row md:gap-8 md:p-10">
          <div className="flex mt-30 w-full md:mt-10 md:max-h-full md:w-auto md:self-start">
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

          {!isMobile && selectedCharger && options && (
            <ClickAway className="self-end translate-y-10" onClickAway={() => setChargerId(null)}>
              <ReservationCard
                key={`${selectedCharger.id}-${activeWindow?.rank ?? 'none'}`}
                charger={selectedCharger}
                option={activeWindow}
                hours={hours}
              />
            </ClickAway>
          )}

          {!isMobile && selectedCharger && !options && (
            <ClickAway className="ml-auto self-center -translate-y-12" onClickAway={() => setChargerId(null)}>
              <ManualReservationPanel charger={selectedCharger} onClose={() => setChargerId(null)} />
            </ClickAway>
          )}
        </div>
      </section>

      {modalOpen && selectedCharger && (
        <div className="fixed inset-0 z-[1300] flex items-center justify-center overscroll-contain bg-black/60 p-4">
          <ClickAway className="w-full max-w-sm" onClickAway={() => setManualOpen(false)}>
            <ManualReservationPanel charger={selectedCharger} onClose={() => setManualOpen(false)} />
          </ClickAway>
        </div>
      )}

      {showReservations && (
        <ClickAway
          className="pointer-events-none fixed inset-x-3 bottom-4 top-20 z-overlay flex items-start md:inset-x-auto md:bottom-10 md:right-10 md:top-24"
          onClickAway={() => setShowReservations(false)}>
          <MyReservationPanel onClose={() => setShowReservations(false)} />
        </ClickAway>
      )}
    </main>
  )
}