import { AnimatePresence, motion } from 'framer-motion'
import { CalendarCheck, Phone } from 'lucide-react'
import { clinic } from '../data/clinic'
import { WhatsAppIcon } from './BrandIcons'
import { useAppointment } from './appointment/AppointmentContext'

const item =
  'group relative grid size-14 place-items-center rounded-full shadow-[0_10px_30px_-10px_rgba(8,21,42,0.55)] ring-1 transition-[transform,background-color] duration-200 hover:-translate-y-0.5'

function Tip({ children }) {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute right-full top-1/2 mr-3 hidden -translate-y-1/2 translate-x-1 whitespace-nowrap rounded-[3px] bg-navy-950 px-3 py-1.5 text-xs font-medium text-white opacity-0 transition duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 md:block"
    >
      {children}
    </span>
  )
}

/**
 * Phones: sticky bottom bar (Call · WhatsApp · Book).
 * Larger screens: floating round buttons.
 * Hidden while the appointment dialog or mobile menu is open.
 */
export default function FloatingContact({ hidden = false }) {
  const { isOpen, openAppointment } = useAppointment()
  const show = !isOpen && !hidden

  return (
    <AnimatePresence>
      {show && (
        <motion.nav
          key="quick-contact"
          aria-label="Quick contact"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.25 }}
        >
          {/* Mobile bar */}
          <div
            className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-[1fr_1fr_1.6fr] gap-2 border-t border-line-soft bg-white/95 px-3 pt-2.5 backdrop-blur-md sm:hidden"
            style={{ paddingBottom: 'calc(0.625rem + env(safe-area-inset-bottom))' }}
          >
            <a
              href={clinic.phoneHref}
              className="flex h-12 items-center justify-center gap-1.5 rounded-[3px] border border-navy-900/20 text-sm font-medium text-navy-900"
            >
              <Phone size={16} aria-hidden="true" /> Call
            </a>
            <a
              href={clinic.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 items-center justify-center gap-1.5 rounded-[3px] bg-[#1f9d55] text-sm font-medium text-white"
            >
              <WhatsAppIcon size={17} /> Chat
              <span className="sr-only">on WhatsApp (opens in a new tab)</span>
            </a>
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => openAppointment()}
              className="flex h-12 items-center justify-center gap-1.5 rounded-[3px] bg-navy-900 text-sm font-medium text-white"
            >
              <CalendarCheck size={16} aria-hidden="true" /> Book appointment
            </button>
          </div>

          {/* Tablet / desktop floating buttons */}
          <div
            className="fixed bottom-6 right-6 z-40 hidden flex-col gap-3 sm:flex"
            style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
          >
            <a
              href={clinic.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with Brunda clinic on WhatsApp (opens in a new tab)"
              className={`${item} bg-[#1f9d55] text-white ring-white/30 hover:bg-[#188a49]`}
            >
              <WhatsAppIcon size={26} />
              <Tip>WhatsApp the clinic</Tip>
            </a>
            <a
              href={clinic.phoneHref}
              aria-label={`Call Brunda clinic on ${clinic.phoneDisplay}`}
              className={`${item} bg-navy-900 text-white ring-white/20 hover:bg-navy-700`}
            >
              <Phone size={21} strokeWidth={1.9} />
              <Tip>Call {clinic.phoneDisplay}</Tip>
            </a>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  )
}
