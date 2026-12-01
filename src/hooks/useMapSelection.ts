import { useCallback, useEffect, useMemo, useState } from 'react'
import type { BestOption, Charger } from '../api/types/types'

interface UseMapSelectionParams {
  chargers: Charger[]
  options: BestOption[] | null | undefined
}

export function useMapSelection({ chargers, options }: UseMapSelectionParams) {
  const [windowRank, setWindowRank] = useState<number | null>(null)
  const [chargerId, setChargerId] = useState<number | null>(null)
  const [manualOpen, setManualOpen] = useState(false)

  useEffect(() => {
    if (!options?.length) {
      setWindowRank(null)
      return
    }
    setWindowRank((prev) => (options.some((o) => o.rank === prev) ? prev : options[0].rank))
  }, [options])

  const activeWindow = useMemo(
    () => options?.find((o) => o.rank === windowRank),
    [options, windowRank],
  )

  const selectedCharger = useMemo(
    () => chargers.find((c) => c.id === chargerId),
    [chargers, chargerId],
  )

  const activeChargerIds = useMemo(
    () => (activeWindow ? new Set(activeWindow.availableChargers.map((c) => c.id)) : null),
    [activeWindow],
  )

  const selectWindow = useCallback(
    (rank: number) => {
      setWindowRank(rank)
      const free = options?.find((o) => o.rank === rank)?.availableChargers ?? []
      setChargerId((prev) => (prev !== null && free.some((c) => c.id === prev) ? prev : null))
    },
    [options],
  )

  const selectCharger = useCallback((charger: Charger) => {
    setManualOpen(false)
    setChargerId(charger.id)
  }, [])

  const clearCharger = useCallback(() => {
    setChargerId(null)
    setManualOpen(false)
  }, [])

  const resetSelection = useCallback(() => {
    setWindowRank(null)
    setChargerId(null)
    setManualOpen(false)
  }, [])

  return { windowRank, chargerId, manualOpen, setManualOpen, activeWindow, selectedCharger, activeChargerIds, selectWindow, selectCharger, clearCharger, resetSelection,
  }
}