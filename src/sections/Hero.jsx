import { ArrowRight, Phone } from 'lucide-react'
import { clinic } from '../data/clinic'
import { images } from '../data/images'
import Img from '../components/Img'
import AppointmentButton from '../components/appointment/AppointmentButton'
import { buttonClass } from '../lib/buttonClass'

const index = [
  {
    no: '01',
    title: 'Ear, Nose & Throat',
    body: 'Sinus & allergy, ear surgery, vertigo, voice, head & neck, children’s ENT.',
    href: '#treatments',
    tab: 'ent',
    who: 'Dr. Meghana Janardhan',
  },
  {
    no: '02',
    title: 'Orthopaedics',
    body: 'Arthroscopy, joint replacement, sports injuries, trauma and spine care.',
    href: '#treatments',
    tab: 'ortho',
    who: 'Dr. Nagaraj M',
  },
]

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
      className="relative flex h-[calc(100svh-4.5rem)] min-h-[30rem] flex-col overflow-hidden md:h-[calc(100svh-6.75rem)] lg:h-[calc(100svh-7.25rem)] lg:min-h-[32rem]"
    >
      <div className="wrap grid min-h-0 flex-1 grid-rows-[auto_1fr] gap-[2.5svh] pb-[2.5svh] pt-[3svh] lg:grid-cols-12 lg:grid-rows-1 lg:gap-12 lg:py-[5svh]">
        {/* Copy */}
        <div className="flex flex-col justify-center lg:col-span-6 xl:col-span-5 xl:pr-2">
          <p className="eyebrow flex items-center gap-3 text-[0.6875rem] text-teal-700 sm:text-xs">
            <span className="h-px w-8 bg-teal-600" aria-hidden="true" />
            ENT & Orthopaedics · Vijayanagar, Bengaluru
          </p>

          <h1
            id="hero-title"
            className="mt-[2svh] text-[clamp(1.9rem,min(8.6vw,5svh),3rem)] leading-[1.06] text-navy-900 lg:mt-[3svh] lg:text-[clamp(2.4rem,min(4.4vw,7.6svh),4.1rem)]"
          >
            Specialist care for ears, sinuses <span className="italic text-teal-700">&amp;</span> joints — close to home.
          </h1>

          <p className="mt-[1.8svh] max-w-[34rem] text-[0.9375rem] leading-relaxed text-muted sm:text-[1.0625rem] lg:mt-[3svh] lg:text-lg">
            <span className="sm:hidden">ENT and orthopaedic surgeons under one roof in Vijayanagar.</span>
            <span className="hidden sm:inline">
              {clinic.name} brings an ENT surgeon and an orthopaedic surgeon under one roof — for ear, nose and
              throat problems, joint pain, sports injuries, fractures and more.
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
              image={images.doctorsTogether}
              priority
              sizes="(min-width: 1280px) 60vw, (min-width: 1024px) 50vw, 100vw"
              alt="Dr. Nagaraj M and Dr. Meghana Janardhan standing in front of the Brunda clinic logo at the Vijayanagar centre"
              className="size-full object-cover object-[50%_30%]"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/70 to-transparent px-4 pb-3 pt-10 text-xs text-white/90">
              Dr. Nagaraj M, Orthopaedics &nbsp;·&nbsp; Dr. Meghana Janardhan, ENT
            </figcaption>
          </div>
        </figure>
      </div>
    </section>
  )
}

/** ENT / Orthopaedics quick links — sits directly below the hero. */
export function SpecialityIndex({ onSelectSpeciality }) {
  return (
    <div id="specialities-index" className="border-y border-line bg-paper">
      <div className="wrap grid divide-y divide-line md:grid-cols-2 md:divide-x md:divide-y-0">
        {index.map((s) => (
          <a
            key={s.no}
            href={s.href}
            onClick={() => onSelectSpeciality?.(s.tab)}
            className="group flex gap-5 py-7 transition-colors md:px-8 md:py-9 md:first:pl-0 lg:px-10"
          >
            <span className="pt-1.5 font-sans text-xs font-semibold tabular-nums text-teal-700">{s.no}</span>
            <span className="flex-1">
              <span className="flex items-center justify-between gap-4">
                <span className="font-serif text-2xl text-navy-900 sm:text-[1.75rem]">{s.title}</span>
                <ArrowRight
                  size={18}
                  aria-hidden="true"
                  className="shrink-0 text-navy-900/40 transition duration-300 group-hover:translate-x-1 group-hover:text-teal-700"
                />
              </span>
              <span className="mt-2 block text-[0.9375rem] leading-relaxed text-muted">{s.body}</span>
              <span className="mt-3 block text-xs font-medium uppercase tracking-[0.12em] text-navy-900/60">
                {s.who}
              </span>
            </span>
          </a>
        ))}
      </div>
    </div>
  )
}
