import { AnimatePresence, motion } from 'framer-motion'
import { Phone } from 'lucide-react'
import { clinic } from '../data/clinic'
import { WhatsAppIcon } from './BrandIcons'
import { useAppointment } from './appointment/AppointmentContext'

const item =
  'group relative grid size-[3.25rem] place-items-center rounded-full shadow-[0_10px_30px_-10px_rgba(8,21,42,0.55)] ring-1 transition-[transform,background-color] duration-200 hover:-translate-y-0.5 sm:size-14'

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

/** Fixed phone + WhatsApp shortcuts. Hidden while the appointment dialog is open. */
export default function FloatingContact({ hidden = false }) {
  const { isOpen } = useAppointment()
  const show = !isOpen && !hidden

  return (
    <AnimatePresence>
      {show && (
        <motion.nav
          aria-label="Quick contact"
          className="fixed bottom-4 right-4 z-40 flex flex-col gap-3 sm:bottom-6 sm:right-6"
          style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.25 }}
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
        </motion.nav>
      )}
    </AnimatePresence>
  )
}
