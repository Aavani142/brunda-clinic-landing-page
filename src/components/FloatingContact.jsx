import { AnimatePresence, motion } from 'framer-motion'
import { clinic } from '../data/clinic'
import { useAppointment } from './appointment/AppointmentContext'

/** Dark floating pill: Call · WhatsApp · Book. Hidden while the dialog or mobile menu is open. */
export default function FloatingContact({ hidden = false }) {
  const { isOpen, openAppointment } = useAppointment()
  const show = !isOpen && !hidden

  return (
    <AnimatePresence>
      {show && (
        <motion.nav
          key="quick-contact"
          aria-label="Quick contact"
          className="fixed inset-x-3 bottom-3 z-40 flex justify-center sm:bottom-5"
          style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.25 }}
        >
          <div className="flex w-full items-center gap-1 rounded-full bg-ink/95 p-1.5 text-[0.875rem] font-medium text-white shadow-[0_20px_40px_-16px_rgba(0,0,0,0.6)] backdrop-blur sm:w-auto sm:gap-2">
            <span className="hidden pl-4 pr-2 text-white/60 md:inline">Not sure what you need? Ask the clinic</span>
            <a href={clinic.phoneHref} className="flex h-11 flex-1 items-center justify-center rounded-full px-4 hover:bg-white/10 sm:flex-none">
              Call
            </a>
            <a
              href={clinic.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-11 flex-1 items-center justify-center rounded-full px-4 hover:bg-white/10 sm:flex-none"
            >
              WhatsApp<span className="sr-only"> (opens in a new tab)</span>
            </a>
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => openAppointment()}
              className="flex h-11 flex-[1.6] items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-brand px-5 text-white hover:bg-brand-700 sm:flex-none"
            >
              <span className="sm:hidden">Book now</span>
              <span className="hidden sm:inline">Book appointment</span>
            </button>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  )
}
