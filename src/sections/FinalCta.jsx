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
    <section aria-labelledby="cta-title" className="bg-white py-16 sm:py-20">
      <div className="wrap">
        <Reveal className="relative isolate overflow-hidden rounded-[2rem] bg-gradient-to-br from-teal-800 via-teal-700 to-[#3b82f6] px-6 py-12 text-white sm:px-12 sm:py-16 lg:px-16">
          <div className="absolute inset-y-0 right-0 -z-10 hidden w-[40%] lg:block">
            <Img image={images.reception} alt="" sizes="40vw" className="size-full object-cover opacity-30 mix-blend-luminosity" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#2f6fe6] via-[#2f6fe6]/40 to-transparent" />
          </div>
          <div className="max-w-2xl">
            <h2 id="cta-title" className="text-[2.1rem] leading-[1.1] sm:text-5xl">
              Book your consultation today
            </h2>
            <p className="mt-4 max-w-lg text-[1.0625rem] leading-relaxed text-white/85">
              Monday to Saturday, 6:00 PM to 9:00 PM at MC Layout, Vijayanagar. The clinic will confirm your time.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <AppointmentButton variant="light" size="lg">
                Book appointment <ArrowRight size={17} aria-hidden="true" />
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
          </div>
        </Reveal>
      </div>
    </section>
  )
}
