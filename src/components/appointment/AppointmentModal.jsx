import { useRef } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import useBodyScrollLock from '../../hooks/useBodyScrollLock'
import useFocusTrap from '../../hooks/useFocusTrap'
import AppointmentForm from './AppointmentForm'

export default function AppointmentModal({ open, prefill, session, onClose }) {
  const panelRef = useRef(null)
  useBodyScrollLock(open)
  useFocusTrap(panelRef, open, onClose)

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          key="appointment-overlay"
          className="fixed inset-0 z-[60] flex items-end justify-center bg-navy-950/55 backdrop-blur-[2px] sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onMouseDown={(e) => {
            // Close only when the press starts on the backdrop itself.
            if (e.target === e.currentTarget) onClose()
          }}
        >
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="appointment-title"
            aria-describedby="appointment-desc"
            className="relative flex max-h-[94dvh] w-full flex-col overflow-hidden rounded-t-xl bg-white shadow-[0_30px_80px_-20px_rgba(8,21,42,0.45)] sm:max-h-[90dvh] sm:max-w-[40rem] sm:rounded-md"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 24, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            <header className="flex items-start justify-between gap-6 border-b border-line-soft px-5 pb-4 pt-5 sm:px-8 sm:pt-7">
              <div>
                <p className="eyebrow text-teal-700">Appointment enquiry</p>
                <h2 id="appointment-title" className="mt-2 text-[1.75rem] leading-tight text-navy-900 sm:text-3xl">
                  Request a consultation
                </h2>
                <p id="appointment-desc" className="mt-1.5 text-sm text-muted">
                  Sent to the clinic via WhatsApp. Fields marked <span aria-hidden="true">*</span>
                  <span className="sr-only">with an asterisk</span> are required.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="-mr-2 -mt-1 grid size-10 shrink-0 place-items-center rounded-full text-navy-900/70 transition hover:bg-paper hover:text-navy-900"
                aria-label="Close appointment form"
              >
                <X size={20} strokeWidth={1.75} />
              </button>
            </header>
            <div className="overflow-y-auto overscroll-contain">
              <AppointmentForm key={session} prefill={prefill} onClose={onClose} />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
