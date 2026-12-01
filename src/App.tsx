import { useState } from 'react'
import { HeroSection } from './components/home/HeroSection'
import { MapPage } from './components/map/MapPage'
import { MyReservationButton } from './components/reservations/MyReservationButton'
import { MyReservationPanel } from './components/reservations/MyReservationPanel'
import { ClickAway } from './components/ui/ClickAway'
import { Header } from './components/ui/Header'
import { useBestOptions } from './hooks/useBestOptions'
import { useCharger } from './hooks/useCharger'
import { useMapSelection } from './hooks/useMapSelection'

export default function App() {
  const { chargers } = useCharger()
  const { options, loading, error, search, reset } = useBestOptions()
  const [hours, setHours] = useState(0)
  const [showReservations, setShowReservations] = useState(false)

  const selection = useMapSelection({ chargers, options })

  const handleSearch = async (value: number) => {
    setHours(value)
    selection.clearCharger()
    await search(value)
  }

  const handleBack = () => {
    reset()
    selection.resetSelection()
  }

  const toggleReservations = () => {
    setShowReservations((open) => !open)
    selection.clearCharger()
  }

  const handleSelectCharger = (charger: Parameters<typeof selection.selectCharger>[0]) => {
    setShowReservations(false)
    selection.selectCharger(charger)
  }

  const closeAllPanels = () => {
    setShowReservations(false)
    selection.clearCharger()
  }

  return (
    <main className="relative overflow-x-clip">
      <Header>
        <MyReservationButton onClick={toggleReservations} />
      </Header>

      <HeroSection />

      <MapPage
        chargers={chargers}
        hours={hours}
        options={options}
        loading={loading}
        error={error}
        activeWindow={selection.activeWindow}
        selectedCharger={selection.selectedCharger}
        chargerId={selection.chargerId}
        activeChargerIds={selection.activeChargerIds}
        manualOpen={selection.manualOpen}
        lockScrollWhenPanelOpen={showReservations}
        onSearch={handleSearch}
        onSelectWindow={selection.selectWindow}
        onSelectCharger={handleSelectCharger}
        onClearCharger={selection.clearCharger}
        onOpenManual={() => selection.setManualOpen(true)}
        onCloseManual={() => selection.setManualOpen(false)}
        onBack={handleBack}
        onBackgroundClick={closeAllPanels}/>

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