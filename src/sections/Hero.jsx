import { ArrowUpRight, CalendarCheck2, Clock3, MapPin, ShieldCheck, Stethoscope } from 'lucide-react'
import { clinic } from '../data/clinic'
import { images } from '../data/images'
import Img from '../components/Img'
import AppointmentButton from '../components/appointment/AppointmentButton'
import { buttonClass } from '../lib/buttonClass'

const highlights = [
  { icon: Stethoscope, title: 'Orthopaedics & ENT' },
  { icon: Clock3, title: 'Evening appointments' },
  { icon: MapPin, title: 'Vijayanagar, Bengaluru' },
]

/*
  One-screen hero: the section height is locked to the visible viewport
  (minus the navbar), so nothing scrolls on phone or laptop.
  100dvh is used so mobile browser toolbars don't push content off-screen.
*/
export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="px-2 pt-1 sm:px-3">
      <div className="relative isolate h-[calc(100dvh-4.5rem)] min-h-[28rem] overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-[#e6f4ff] via-[#f4faff] to-[#dff4f3] sm:h-[calc(100dvh-5.25rem)] sm:rounded-[2.5rem]">
        {/* soft background glows */}
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-16 size-72 rounded-full bg-white/70 blur-3xl sm:size-96" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-16 size-72 rounded-full bg-teal-200/40 blur-3xl" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:radial-gradient(rgba(15,23,42,0.12)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom_right,black,transparent_55%)]"
        />

        <div className="wrap relative grid h-full grid-cols-1 grid-rows-[auto_minmax(0,1fr)_auto] gap-y-2 py-4 sm:py-6 lg:grid-cols-[1.05fr_0.95fr] lg:grid-rows-[minmax(0,1fr)_auto] lg:gap-x-10 lg:gap-y-4 lg:py-8">
          {/* ---------- Copy ---------- */}
          <div className="relative z-10 min-w-0 lg:col-start-1 lg:row-start-1 lg:self-center">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/85 px-3 py-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-brand shadow-sm ring-1 ring-white sm:text-xs">
              <span aria-hidden="true" className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-teal-500/60" />
                <span className="relative inline-flex size-2 rounded-full bg-teal-600" />
              </span>
              Your health, our priority
            </p>

            <h1
              id="hero-title"
              className="mt-3 max-w-[42rem] text-[clamp(1.9rem,8.4vw,2.6rem)] font-semibold leading-[1.04] tracking-[-0.045em] text-navy-900 sm:mt-4 sm:text-[clamp(2.6rem,6vw,3.8rem)] lg:mt-5 lg:text-[clamp(3.2rem,5vw,4.9rem)]"
            >
              Quality care
              <br />
              for a healthier <span className="bg-gradient-to-r from-brand to-teal-600 bg-clip-text text-transparent">life.</span>
            </h1>

            <p className="mt-2.5 max-w-xl text-[0.8rem] leading-relaxed text-muted sm:mt-4 sm:text-base lg:text-lg">
              Expert orthopaedic and ENT care to help you move, feel, and live better — close to home in Vijayanagar.
            </p>

            <div className="mt-3.5 flex items-center gap-2 sm:mt-6 sm:gap-3">
              <AppointmentButton size="lg" className="flex-1 px-3 text-[0.8rem] shadow-lg shadow-brand/25 sm:flex-none sm:px-6 sm:text-base">
                Book appointment <ArrowUpRight aria-hidden="true" size={16} />
              </AppointmentButton>
              <a
                href={clinic.phoneHref}
                className={buttonClass({
                  variant: 'outline',
                  size: 'lg',
                  className: 'flex-1 border-white bg-white/80 px-3 text-[0.8rem] text-navy-900 hover:bg-white sm:flex-none sm:px-6 sm:text-base',
                })}
              >
                <span className="sm:hidden">Call clinic</span>
                <span className="hidden sm:inline">Call {clinic.phoneDisplay}</span>
              </a>
            </div>

            {/* trust line (laptop only, keeps phone compact) */}
            <p className="mt-6 hidden items-center gap-2 text-sm font-medium text-navy-900/70 lg:flex">
              <ShieldCheck aria-hidden="true" size={18} className="text-teal-600" />
              Experienced consultants · Personal, unhurried consultations
            </p>
          </div>

          {/* ---------- Doctor image ---------- */}
          <figure className="relative min-h-0 w-full lg:col-start-2 lg:row-start-1">
            {/* arch + circle backdrop */}
            <div aria-hidden="true" className="absolute inset-x-[4%] bottom-0 top-[6%] rounded-t-[50%] bg-gradient-to-b from-[#bfe3ff] to-[#d5f1f1] lg:inset-x-[8%]" />
            <div aria-hidden="true" className="absolute bottom-0 left-[2%] size-[38%] max-h-48 rounded-full bg-teal-300/40 blur-2xl" />

            <Img
              image={images.nagaraj}
              priority
              sizes="(min-width: 1024px) 45vw, 90vw"
              alt="Dr. Nagaraj M, consultant orthopaedic surgeon at Brunda clinic, Vijayanagar"
              className="absolute inset-0 size-full object-cover object-[50%_8%] [mask-image:linear-gradient(to_bottom,black_88%,transparent)]"
            />

            {/* floating cards */}
            <div className="absolute left-0 top-[14%] flex items-center gap-2 rounded-2xl bg-white/90 px-2.5 py-2 shadow-lg shadow-navy-900/10 ring-1 ring-white backdrop-blur sm:left-[2%] sm:gap-3 sm:px-3.5 sm:py-2.5">
              <span className="grid size-7 place-items-center rounded-full bg-teal-50 text-teal-600 sm:size-9">
                <CalendarCheck2 aria-hidden="true" size={16} />
              </span>
              <span className="text-[0.62rem] font-semibold leading-tight text-navy-900 sm:text-sm">
                Evening
                <br />
                slots open
              </span>
            </div>

            <figcaption className="absolute bottom-2 right-0 rounded-2xl bg-white/95 px-3 py-2 text-right shadow-lg shadow-navy-900/10 ring-1 ring-white sm:bottom-5 sm:right-[2%] sm:px-4 sm:py-2.5">
              <span className="block text-[0.7rem] font-semibold leading-tight text-navy-900 sm:text-sm">Dr. Nagaraj M</span>
              <span className="block text-[0.58rem] font-medium text-brand sm:text-xs">Consultant Orthopaedics</span>
            </figcaption>
          </figure>

          {/* ---------- Highlights strip ---------- */}
          <ul className="relative z-10 grid grid-cols-3 gap-1 rounded-2xl bg-white/70 px-1.5 py-2 ring-1 ring-white backdrop-blur sm:gap-4 sm:px-4 sm:py-3 lg:col-span-2 lg:row-start-2">
            {highlights.map(({ icon: Icon, title }) => (
              <li
                key={title}
                className="flex min-w-0 flex-col items-center justify-center gap-1 text-center text-[0.6rem] font-medium leading-tight text-navy-900 sm:flex-row sm:gap-2.5 sm:text-sm"
              >
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-white text-brand shadow-sm sm:size-9">
                  <Icon aria-hidden="true" size={15} strokeWidth={1.8} />
                </span>
                <span>{title}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
