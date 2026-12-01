import type { BestOption, Charger } from '../../api/types/types'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { MAP_SECTION_ID } from '../../lib/config'
import { ManualReservationPanel } from '../reservations/ManualReservationPanel'
import { ReservationCard } from '../reservations/ReservationCard'
import { ResultPanel } from '../result/ResultPanel'
import { SearchPanel } from '../search/SearchPanel'
import { ClickAway } from '../ui/ClickAway'
import { ChargerMarker } from './ChargerMarker'
import { FocusArea } from './FocusArea'
import { MapView } from './MapView'

interface MapPageProps {
  chargers: Charger[]
  hours: number
  options: BestOption[] | null | undefined
  loading: boolean
  error: string | null,
  activeWindow: BestOption | undefined
  selectedCharger: Charger | undefined
  chargerId: number | null
  activeChargerIds: Set<number> | null
  manualOpen: boolean
  lockScrollWhenPanelOpen?: boolean
  onSearch: (hours: number) => void
  onSelectWindow: (rank: number) => void
  onSelectCharger: (charger: Charger) => void
  onClearCharger: () => void
  onOpenManual: () => void
  onCloseManual: () => void
  onBack: () => void
  onBackgroundClick: () => void
}

export function MapPage({
  chargers,
  hours,
  options,
  loading,
  error,
  activeWindow,
  selectedCharger,
  chargerId,
  activeChargerIds,
  manualOpen,
  lockScrollWhenPanelOpen = false,
  onSearch,
  onSelectWindow,
  onSelectCharger,
  onClearCharger,
  onOpenManual,
  onCloseManual,
  onBack,
  onBackgroundClick,
}: MapPageProps) {
  const isMobile = useMediaQuery('(max-width: 767px)')
  const isMobileManualModal = isMobile && !!selectedCharger && manualOpen

  useLockBodyScroll(isMobileManualModal || (isMobile && lockScrollWhenPanelOpen))

  return (
    <section
      id={MAP_SECTION_ID}
      className="relative flex min-h-dvh flex-col gap-3 bg-solar-section px-4 pb-4 pt-[4.5rem] md:block md:h-dvh md:min-h-0 md:overflow-hidden md:bg-transparent md:bg-none md:p-0">
      <div className="relative order-2 aspect-square w-full overflow-hidden rounded-card border border-panel-edge shadow-panel md:absolute md:inset-0 md:order-none md:aspect-auto md:w-auto md:rounded-none md:border-0 md:shadow-none">
        <MapView flyTarget={selectedCharger} onBackgroundClick={onBackgroundClick}>
          <FocusArea chargers={chargers} />
          {chargers.map((c, i) => (
            <ChargerMarker
              key={c.id}
              charger={c}
              index={i}
              active={!activeChargerIds || activeChargerIds.has(c.id)}
              selected={c.id === chargerId}
              onSelect={onSelectCharger}/>
          ))}
        </MapView>

        {selectedCharger && !manualOpen && (
          <ClickAway
            className="pointer-events-auto absolute bottom-3 right-3 z-overlay w-56 md:hidden"
            onClickAway={onClearCharger}>
            <ReservationCard
              key={`${selectedCharger.id}-${activeWindow?.rank ?? 'none'}`}
              charger={selectedCharger}
              option={activeWindow}
              hours={hours}
              onOpenManual={onOpenManual}/>
          </ClickAway>
        )}
      </div>

      <div className="order-1 flex w-full flex-col gap-3 md:pointer-events-none md:absolute md:inset-0 md:z-overlay md:w-auto md:flex-row md:gap-8 md:p-10">
        <div className="mt-30 flex w-full md:mt-10 md:max-h-full md:w-auto md:self-start">
          {options ? (
            <ResultPanel
              hours={hours}
              options={options}
              activeWindow={activeWindow}
              selectedChargerId={chargerId ?? undefined}
              onSelectWindow={onSelectWindow}
              onSelectCharger={onSelectCharger}
              onBack={onBack}/>
          ) : (
            <SearchPanel loading={loading} error={error} onSearch={onSearch} />
          )}
        </div>

        {selectedCharger && options && (
          <ClickAway
            className="pointer-events-auto hidden self-end translate-y-10 md:block"
            onClickAway={onClearCharger}>
            <ReservationCard
              key={`${selectedCharger.id}-${activeWindow?.rank ?? 'none'}`}
              charger={selectedCharger}
              option={activeWindow}
              hours={hours}/>
          </ClickAway>
        )}

        {selectedCharger && !options && (
          <ClickAway
            className="hidden pointer-events-auto translate-y-[-3rem] self-center md:ml-auto md:block"
            onClickAway={onClearCharger}>
            <ManualReservationPanel charger={selectedCharger} onClose={onClearCharger} />
          </ClickAway>
        )}
      </div>

      {isMobileManualModal && selectedCharger && (
        <div className="fixed pointer-events-auto inset-0 z-[1300] flex items-center justify-center overscroll-contain bg-black/60 p-4 md:hidden">
          <ClickAway className="w-full max-w-sm" onClickAway={onCloseManual}>
            <ManualReservationPanel charger={selectedCharger} onClose={onCloseManual} />
          </ClickAway>
        </div>
      )}
    </section>
  )
}