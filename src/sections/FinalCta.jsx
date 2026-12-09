import { ArrowRight, Phone } from 'lucide-react'
import { clinic } from '../data/clinic'
import { images } from '../data/images'
import Img from '../components/Img'
import Reveal from '../components/Reveal'
import { WhatsAppIcon } from '../components/BrandIcons'
import AppointmentButton from '../components/appointment/AppointmentButton'
import { buttonClass } from '../lib/buttonClass'

export default function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="relative isolate overflow-hidden bg-navy-800 text-white">
      <div className="absolute inset-y-0 right-0 -z-10 hidden w-[42%] lg:block">
        <Img image={images.reception} alt="" sizes="42vw" className="size-full object-cover opacity-35 mix-blend-luminosity" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-800 via-navy-800/40 to-transparent" />
      </div>
      <div className="wrap py-20 sm:py-24 lg:py-28">
        <Reveal className="max-w-2xl">
          <p className="eyebrow text-teal-300">Appointments</p>
          <h2 id="cta-title" className="mt-4 text-[2.4rem] leading-[1.08] sm:text-[3.4rem]">
            Book a consultation at Brunda, Vijayanagar.
          </h2>
          <p className="mt-6 max-w-lg text-[1.0625rem] leading-relaxed text-white/70">
            Send an enquiry on WhatsApp or call during clinic hours — Monday to Saturday, 6:00 PM to 9:00 PM. The
            clinic will confirm your appointment time.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <AppointmentButton variant="light" size="lg">
              Book an appointment <ArrowRight size={17} aria-hidden="true" />
            </AppointmentButton>
            <a href={clinic.phoneHref} className={buttonClass({ variant: 'outline-light', size: 'lg' })}>
              <Phone size={16} aria-hidden="true" /> {clinic.phoneDisplay}
            </a>
            <a
              href={clinic.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClass({ variant: 'outline-light', size: 'lg' })}
            >
              <WhatsAppIcon size={17} /> WhatsApp
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
