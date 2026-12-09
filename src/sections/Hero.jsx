import { ArrowRight, Phone } from 'lucide-react'
import { clinic } from '../data/clinic'
import { images } from '../data/images'
import Img from '../components/Img'
import AppointmentButton from '../components/appointment/AppointmentButton'
import { buttonClass } from '../lib/buttonClass'

/*
 * The hero fills exactly one screen below the sticky header:
 * header = 4.5rem (mobile), 4.5rem + 2.25rem strip (md), 5rem + 2.25rem strip (lg).
 * Type and spacing scale with screen height so nothing needs scrolling.
 */
export default function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative flex h-[calc(100svh-8.875rem)] min-h-[28rem] sm:h-[calc(100svh-4.5rem)] sm:min-h-[30rem] flex-col overflow-hidden md:h-[calc(100svh-6.75rem)] lg:h-[calc(100svh-7.25rem)] lg:min-h-[32rem]"
    >
      <div className="wrap grid min-h-0 flex-1 grid-rows-[auto_1fr] gap-[2.5svh] pb-[2.5svh] pt-[3svh] lg:grid-cols-12 lg:grid-rows-1 lg:gap-12 lg:py-[5svh]">
        {/* Copy */}
        <div className="flex flex-col justify-center lg:col-span-6 xl:col-span-5 xl:pr-2">
          <p className="eyebrow flex items-center gap-3 text-[0.6875rem] text-teal-700 sm:text-xs">
            <span className="h-px w-8 bg-teal-600" aria-hidden="true" />
            Orthopaedics · Vijayanagar, Bengaluru
          </p>

          <h1
            id="hero-title"
            className="mt-[2svh] text-[clamp(1.9rem,min(8.6vw,5svh),3rem)] leading-[1.06] text-navy-900 lg:mt-[3svh] lg:text-[clamp(2.4rem,min(4.4vw,7.6svh),4.1rem)]"
          >
            Knee, joint <span className="italic text-teal-700">&amp;</span> sports injury care — close to home.
          </h1>

          <p className="mt-[1.8svh] max-w-[34rem] text-[0.9375rem] leading-relaxed text-muted sm:text-[1.0625rem] lg:mt-[3svh] lg:text-lg">
            <span className="sm:hidden">AIIMS-trained orthopaedic surgeon in Vijayanagar.</span>
            <span className="hidden sm:inline">
              Dr. Nagaraj M — AIIMS-trained, with joint replacement and arthroscopy fellowships from the UK and
              Australia — treats knee, hip and shoulder pain, ligament tears, fractures and spine problems.
            </span>
          </p>

          <div className="mt-[2.5svh] grid grid-cols-2 gap-2.5 sm:flex sm:items-center sm:gap-3 lg:mt-[4svh]">
            <AppointmentButton size="lg" className="px-3 sm:px-7">
              <span className="sm:hidden">Book now</span>
              <span className="hidden sm:inline">Book an appointment</span>
              <ArrowRight size={17} aria-hidden="true" />
            </AppointmentButton>
            <a href={clinic.phoneHref} className={buttonClass({ variant: 'outline', size: 'lg', className: 'px-3' })}>
              <Phone size={16} aria-hidden="true" />
              <span className="sm:hidden">Call now</span>
              <span className="hidden sm:inline">{clinic.phoneDisplay}</span>
            </a>
          </div>

          <dl className="mt-[2.5svh] grid max-w-md grid-cols-2 gap-6 border-t border-line pt-[2svh] text-[0.8125rem] sm:text-sm lg:mt-[4.5svh]">
            <div>
              <dt className="text-muted">Consultations</dt>
              <dd className="mt-0.5 font-medium text-navy-900">Mon – Sat · 6 – 9 PM</dd>
            </div>
            <div>
              <dt className="text-muted">Location</dt>
              <dd className="mt-0.5 font-medium text-navy-900">MC Layout, Vijayanagar</dd>
            </div>
          </dl>
        </div>

        {/* Image — takes whatever height is left, never pushes content off-screen */}
        <figure className="relative min-h-0 lg:col-span-6 xl:col-span-7 [@media(max-height:560px)_and_(max-width:1023px)]:hidden">
          <div className="absolute inset-0 overflow-hidden rounded-[3px] bg-paper xl:-mr-[max(0px,calc((100vw-78rem)/2))] xl:rounded-none">
            <Img
              image={images.nagaraj}
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              alt="Dr. Nagaraj M, consultant orthopaedic surgeon at Brunda clinic, Vijayanagar"
              className="size-full object-cover object-[50%_15%]"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/70 to-transparent px-4 pb-3 pt-10 text-xs text-white/90">
              Dr. Nagaraj M · MS Orthopaedics (AIIMS), FIKS (UK), FIJR (Australia)
            </figcaption>
          </div>
        </figure>
      </div>
    </section>
  )
}
