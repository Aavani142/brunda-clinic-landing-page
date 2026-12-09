import { AnimatePresence, motion } from 'framer-motion'
import { Phone } from 'lucide-react'
import { clinic } from '../data/clinic'
import { useAppointment } from './appointment/AppointmentContext'
import { WhatsAppIcon } from './BrandIcons'

/** Right-side phone and WhatsApp shortcuts, hidden while the dialog or mobile menu is open. */
export default function FloatingContact({ hidden = false }) {
  const { isOpen } = useAppointment()
  const show = !isOpen && !hidden

  return (
    <AnimatePresence>
      {show && (
        <motion.nav
          key="quick-contact"
          aria-label="Quick contact"
          className="fixed bottom-3 right-3 z-40 sm:bottom-5 sm:right-5"
          style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.25 }}
        >
          <div className="flex flex-col gap-2">
            <a
              href={clinic.phoneHref}
              aria-label="Call Brunda clinic"
              title="Call Brunda clinic"
              className="grid size-12 place-items-center rounded-full bg-ink text-white shadow-[0_8px_24px_-8px_rgba(0,0,0,0.55)] transition-transform hover:scale-105"
            >
              <Phone aria-hidden="true" size={18} />
            </a>
            <a
              href={clinic.whatsappLink}
              aria-label="WhatsApp Brunda clinic (opens in a new tab)"
              title="WhatsApp Brunda clinic"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                window.dataLayer = window.dataLayer || []
                window.dataLayer.push({ event: 'brunda_whatsapp_button_click' })
              }}
              className="grid size-12 place-items-center rounded-full bg-[#1fae5b] text-white shadow-[0_8px_24px_-8px_rgba(0,0,0,0.45)] transition-transform hover:scale-105"
            >
              <WhatsAppIcon size={19} />
            </a>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  )
}
