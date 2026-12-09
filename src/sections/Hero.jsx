import { ArrowRight, Phone } from 'lucide-react'
import { clinic } from '../data/clinic'
import { images } from '../data/images'
import Img from '../components/Img'
import AppointmentButton from '../components/appointment/AppointmentButton'
import { buttonClass } from '../lib/buttonClass'

/*
 * Fills exactly one screen below the sticky header (and above the mobile contact bar):
 * header = 4.5rem (mobile), 4.5rem + 2.25rem strip (md), 5rem + 2.25rem strip (lg).
 */
export default function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex h-[calc(100svh-8.875rem)] min-h-[28rem] flex-col overflow-hidden bg-navy-950 text-white sm:h-[calc(100svh-4.5rem)] sm:min-h-[30rem] md:h-[calc(100svh-6.75rem)] lg:h-[calc(100svh-7.25rem)] lg:min-h-[32rem]"
    >
      {/* Photo: full background on phones, right half on desktop */}
      <div className="absolute inset-0 -z-10 lg:left-auto lg:w-[56%]">
        <Img
          image={images.nagaraj}
          priority
          sizes="(min-width: 1024px) 56vw, 100vw"
          alt="Dr. Nagaraj M, consultant orthopaedic surgeon at Brunda clinic, Vijayanagar"
          className="size-full object-cover object-[50%_12%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/75 to-navy-950/0 lg:bg-gradient-to-r lg:from-navy-950 lg:via-navy-950/40 lg:to-transparent" />
      </div>

      <div className="wrap flex flex-1 flex-col justify-end pb-[4svh] lg:justify-center lg:pb-0">
        <div className="max-w-[36rem]">
          <p className="flex items-center gap-2 text-[0.8125rem] font-medium text-teal-300 sm:text-sm">
            <span className="size-1.5 rounded-full bg-ember" aria-hidden="true" />
            Orthopaedic clinic in Vijayanagar, Bengaluru
          </p>

          <h1
            id="hero-title"
            className="mt-[1.6svh] text-[clamp(2rem,min(9vw,5.4svh),3.2rem)] font-semibold leading-[1.05] tracking-[-0.035em] lg:mt-[2.5svh] lg:text-[clamp(2.6rem,min(4.6vw,8svh),4.5rem)]"
          >
            Knee, joint &amp; sports injury specialist.
          </h1>

          <p className="mt-[1.8svh] text-[0.9375rem] leading-relaxed text-white/75 sm:text-[1.0625rem] lg:mt-[3svh] lg:text-lg">
            Dr. Nagaraj M, MS Orthopaedics (AIIMS), FIKS (UK), FIJR (Australia).
            <span className="hidden sm:inline"> Arthroscopy, joint replacement, fractures and spine care.</span>
          </p>

          <div className="mt-[2.8svh] grid grid-cols-2 gap-2.5 sm:flex sm:gap-3 lg:mt-[4svh]">
            <AppointmentButton variant="light" size="lg" className="px-3 sm:px-7">
              Book appointment
              <ArrowRight size={17} aria-hidden="true" className="max-sm:hidden" />
            </AppointmentButton>
            <a
              href={clinic.phoneHref}
              className={buttonClass({ variant: 'outline-light', size: 'lg', className: 'px-3 sm:px-6' })}
            >
              <Phone size={16} aria-hidden="true" />
              <span className="sm:hidden">Call now</span>
              <span className="hidden sm:inline">{clinic.phoneDisplay}</span>
            </a>
          </div>

          <p className="mt-[2.5svh] text-[0.8125rem] text-white/60 sm:text-sm lg:mt-[4svh]">
            Mon to Sat, 6 to 9 PM <span className="mx-2 text-white/30">|</span> MC Layout, Vijayanagar
          </p>
        </div>
      </div>
    </section>
  )
}
