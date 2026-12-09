import { ArrowRight, Award, Clock, GraduationCap, MapPin, Phone } from 'lucide-react'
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
      className="relative isolate flex h-[calc(100svh-8.875rem)] min-h-[30rem] flex-col overflow-hidden bg-gradient-to-br from-[#eaf3ff] via-[#f5f9ff] to-white sm:h-[calc(100svh-4.5rem)] md:h-[calc(100svh-6.75rem)] lg:h-[calc(100svh-7.25rem)] lg:min-h-[32rem]"
    >
      {/* soft background shapes */}
      <div aria-hidden="true" className="absolute -right-32 -top-32 -z-10 size-[34rem] rounded-full bg-[#d6e7ff]/70 blur-3xl" />
      <div aria-hidden="true" className="absolute -bottom-40 -left-40 -z-10 size-[28rem] rounded-full bg-[#fde7d3]/50 blur-3xl" />

      <div className="wrap grid min-h-0 flex-1 grid-rows-[auto_1fr] gap-[2.5svh] pb-[2.5svh] pt-[3svh] lg:grid-cols-12 lg:grid-rows-1 lg:gap-12 lg:py-[5svh]">
        {/* Copy */}
        <div className="flex flex-col justify-center lg:col-span-6">
          <p className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[0.8125rem] font-semibold text-teal-700 shadow-[0_4px_14px_-6px_rgba(31,91,216,0.35)] ring-1 ring-teal-100">
            <span className="size-1.5 rounded-full bg-ember" aria-hidden="true" />
            Orthopaedic clinic · Vijayanagar
          </p>

          <h1
            id="hero-title"
            className="mt-[2svh] text-[clamp(1.95rem,min(8.6vw,5.2svh),3.1rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-navy-900 lg:mt-[3svh] lg:text-[clamp(2.5rem,min(4.3vw,7.4svh),4rem)]"
          >
            Expert care for your <span className="text-teal-700">knees, joints</span> &amp; sports injuries
          </h1>

          <p className="mt-[1.8svh] max-w-[32rem] text-[0.9375rem] leading-relaxed text-muted sm:text-[1.0625rem] lg:mt-[2.8svh] lg:text-lg">
            Consult Dr. Nagaraj M, AIIMS-trained orthopaedic surgeon with fellowships from the UK and Australia.
          </p>

          <div className="mt-[2.6svh] grid grid-cols-2 gap-2.5 sm:flex sm:gap-3 lg:mt-[4svh]">
            <AppointmentButton size="lg" className="px-3 sm:px-7">
              Book appointment
              <ArrowRight size={17} aria-hidden="true" className="max-sm:hidden" />
            </AppointmentButton>
            <a href={clinic.phoneHref} className={buttonClass({ variant: 'outline', size: 'lg', className: 'px-3 sm:px-6' })}>
              <Phone size={16} aria-hidden="true" />
              <span className="sm:hidden">Call now</span>
              <span className="hidden sm:inline">{clinic.phoneDisplay}</span>
            </a>
          </div>

          <ul className="mt-[2.6svh] flex flex-wrap gap-x-6 gap-y-2 text-[0.8125rem] text-navy-900/80 sm:text-sm lg:mt-[4svh]">
            <li className="flex items-center gap-2">
              <span className="grid size-7 place-items-center rounded-full bg-white text-teal-700 ring-1 ring-teal-100">
                <Clock size={14} aria-hidden="true" />
              </span>
              Mon – Sat, 6 – 9 PM
            </li>
            <li className="flex items-center gap-2">
              <span className="grid size-7 place-items-center rounded-full bg-white text-teal-700 ring-1 ring-teal-100">
                <MapPin size={14} aria-hidden="true" />
              </span>
              MC Layout, Vijayanagar
            </li>
          </ul>
        </div>

        {/* Doctor photo */}
        <figure className="relative min-h-0 lg:col-span-6 [@media(max-height:560px)_and_(max-width:1023px)]:hidden">
          <div className="relative mx-auto h-full w-full lg:mr-0 lg:max-w-[min(100%,calc((100svh-17rem)*0.85))]">
            <div className="absolute inset-0 overflow-hidden rounded-[1.75rem] bg-[#dbe9fd] shadow-[0_30px_60px_-30px_rgba(15,37,71,0.45)] ring-4 ring-white lg:rounded-[2.25rem]">
              <Img
                image={images.nagaraj}
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                alt="Dr. Nagaraj M, consultant orthopaedic surgeon at Brunda clinic, Vijayanagar"
                className="size-full object-cover object-[50%_15%]"
              />
            </div>

            {/* Name card */}
            <figcaption className="absolute inset-x-3 bottom-3 hidden items-center sm:flex justify-between gap-3 rounded-2xl bg-white/95 px-4 py-3 shadow-[0_12px_30px_-12px_rgba(15,37,71,0.35)] backdrop-blur lg:inset-x-5 lg:bottom-5 lg:px-5 lg:py-4">
              <span>
                <span className="block text-[0.9375rem] font-semibold text-navy-900 lg:text-base">Dr. Nagaraj M</span>
                <span className="block text-xs text-muted lg:text-[0.8125rem]">Consultant Orthopaedic Surgeon</span>
              </span>
              <span className="rounded-full bg-teal-100 px-3 py-1 text-xs font-semibold text-teal-800">MS Ortho, AIIMS</span>
            </figcaption>

            {/* Floating badges (desktop) */}
            <div className="absolute -left-8 top-[10%] hidden items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-[0_18px_40px_-18px_rgba(15,37,71,0.4)] lg:flex">
              <span className="grid size-10 place-items-center rounded-xl bg-teal-100 text-teal-700">
                <GraduationCap size={19} aria-hidden="true" />
              </span>
              <span>
                <span className="block text-sm font-semibold text-navy-900">AIIMS-trained</span>
                <span className="block text-xs text-muted">MS Orthopaedics</span>
              </span>
            </div>
            <div className="absolute -right-4 top-[38%] hidden items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-[0_18px_40px_-18px_rgba(15,37,71,0.4)] xl:flex">
              <span className="grid size-10 place-items-center rounded-xl bg-[#fff1e4] text-ember">
                <Award size={19} aria-hidden="true" />
              </span>
              <span>
                <span className="block text-sm font-semibold text-navy-900">UK &amp; Australia</span>
                <span className="block text-xs text-muted">FIKS · FIJR fellowships</span>
              </span>
            </div>
          </div>
        </figure>
      </div>
    </section>
  )
}
