import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import AppointmentModal from './AppointmentModal'
import { track } from '../../lib/track'

const AppointmentContext = createContext(null)

export function AppointmentProvider({ children }) {
  const [state, setState] = useState({ open: false, prefill: {}, session: 0 })

  const openAppointment = useCallback((prefill = {}) => {
    track('book_open', prefill.speciality ? { speciality: prefill.speciality } : {})
    setState((s) => ({ open: true, prefill, session: s.session + 1 }))
  }, [])

  // Auto-open the WhatsApp enquiry form on every visit, shortly after the page appears.
  // Not tracked as 'book_open' so ad reports only count real clicks.
  useEffect(() => {
    const t = window.setTimeout(() => {
      setState((s) => (s.open ? s : { open: true, prefill: {}, session: s.session + 1 }))
    }, 1200)
    return () => window.clearTimeout(t)
  }, [])

  const closeAppointment = useCallback(() => {
    setState((s) => ({ ...s, open: false }))
  }, [])

  const value = useMemo(
    () => ({ isOpen: state.open, openAppointment, closeAppointment }),
    [state.open, openAppointment, closeAppointment],
  )

  return (
    <AppointmentContext.Provider value={value}>
      {children}
      <AppointmentModal
        open={state.open}
        prefill={state.prefill}
        session={state.session}
        onClose={closeAppointment}
      />
    </AppointmentContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAppointment() {
  const ctx = useContext(AppointmentContext)
  if (!ctx) throw new Error('useAppointment must be used inside <AppointmentProvider>')
  return ctx
}
