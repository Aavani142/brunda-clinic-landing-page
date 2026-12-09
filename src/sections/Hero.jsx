import { clinic } from '../data/clinic'
import { images } from '../data/images'
import Img from '../components/Img'
import AppointmentButton from '../components/appointment/AppointmentButton'
import { buttonClass } from '../lib/buttonClass'

/*
 * Simple hero: name, one line, two buttons, photo.
 * Fills the first screen below the header (4.5rem / 5rem on lg); on phones also above the floating bar.
 */
export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="px-2 pt-1 sm:px-3">
      <div className="flex h-[calc(100svh-10.25rem)] min-h-[30rem] flex-col overflow-hidden rounded-[2rem] bg-paper sm:h-[calc(100svh-5.25rem)] sm:rounded-[2.5rem] lg:h-[calc(100svh-5.75rem)] lg:min-h-[34rem]">
        <div className="wrap grid min-h-0 flex-1 grid-rows-[auto_1fr] gap-6 py-6 sm:py-8 lg:grid-cols-2 lg:grid-rows-1 lg:items-center lg:gap-16 lg:py-10">
          <div>
            <p className="text-sm font-medium text-teal-700">Orthopaedic Surgeon · Vijayanagar, Bengaluru</p>

            <h1
              id="hero-title"
              className="mt-3 text-[clamp(2.3rem,10vw,3.4rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-ink lg:mt-4 lg:text-[clamp(3.2rem,min(5vw,9svh),5rem)]"
            >
              Dr. Nagaraj M
            </h1>

            <p className="mt-3 text-lg font-medium text-brand sm:text-xl lg:mt-4 lg:text-2xl">
              Knee, joint &amp; sports injury specialist
            </p>

            <p className="mt-2 text-[0.9375rem] text-muted sm:text-base lg:mt-3">
              MS Orthopaedics (AIIMS) · FIKS (UK) · FIJR (Australia)
            </p>

            <div className="mt-6 grid grid-cols-2 gap-2.5 sm:flex sm:gap-3 lg:mt-9">
              <AppointmentButton size="lg" className="px-3 sm:px-7">
                Book appointment
              </AppointmentButton>
              <a href={clinic.phoneHref} className={buttonClass({ variant: 'outline', size: 'lg', className: 'px-3 sm:px-6' })}>
                <span className="sm:hidden">Call now</span>
                <span className="hidden sm:inline">Call {clinic.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <figure className="relative min-h-0 lg:h-full lg:max-h-[38rem] [@media(max-height:560px)_and_(max-width:1023px)]:hidden">
            <div className="absolute inset-0 overflow-hidden rounded-[1.5rem] bg-paper-2 sm:rounded-[2rem]">
              <Img
                image={images.nagaraj}
                priority
                sizes="(min-width: 1024px) 45vw, 100vw"
                alt="Dr. Nagaraj M, consultant orthopaedic surgeon at Brunda clinic, Vijayanagar"
                className="size-full object-cover object-[50%_15%]"
              />
            </div>
          </figure>
        </div>
      </div>
    </section>
  )
}
