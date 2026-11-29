import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { errorMessage } from '../api/client'
import { cancelReservation, getReservations } from '../api/reservations'
import type { Reservation } from '../api/types/types'

interface Value {
  items: Reservation[]
  loading: boolean
  error: string | null
  refresh: () => Promise<void>
  cancel: (id: number) => Promise<void>
}

const ReservationsContext = createContext<Value | null>(null)

export function ReservationsProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Reservation[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const refresh = useCallback(async () => {
    try {
      setItems(await getReservations())
      setError(null)
    } catch (e) {
      setError(errorMessage(e))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    refresh()
  }, [refresh])

  const cancel = useCallback(
    async (id: number) => {
      try {
        await cancelReservation(id)
      } finally {
        await refresh()
      }
    },
    [refresh],
  )

  const value = useMemo(
    () => ({ items, loading, error, refresh, cancel }),
    [items, loading, error, refresh, cancel],
  )

  return <ReservationsContext.Provider value={value}>{children}</ReservationsContext.Provider>
}

export function useReservations() {
  const ctx = useContext(ReservationsContext)
  if (!ctx) throw new Error('useReservations musi być użyty wewnątrz ReservationsProvider')
  return ctx
}