import { ArrowRight, Check } from 'lucide-react'
import { specialities } from '../data/treatments'
import Reveal from '../components/Reveal'
import AppointmentButton from '../components/appointment/AppointmentButton'

const groups = specialities[0].groups

/** Every treatment visible at once: one row per category, no cards, no clicks. */
export default function Treatments() {
  return (
    <section id="treatments" aria-labelledby="treatments-title" className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="wrap">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="eyebrow text-teal-700">Treatments</p>
            <h2 id="treatments-title" className="mt-3 text-[2.2rem] leading-[1.08] text-navy-900 sm:text-5xl">
              What we treat
            </h2>
          </div>
          <AppointmentButton size="lg" className="max-md:w-full">
            Book a consultation <ArrowRight size={17} aria-hidden="true" />
          </AppointmentButton>
        </Reveal>

        <div className="mt-10 border-t border-navy-900/15 lg:mt-14">
          {groups.map((g) => (
            <Reveal
              key={g.title}
              className="grid gap-4 border-b border-line py-7 sm:py-8 lg:grid-cols-[17rem_1fr] lg:gap-12"
            >
              <div>
                <h3 className="text-xl text-navy-900 sm:text-[1.375rem]">{g.title}</h3>
                {g.note && <p className="mt-1 text-[0.9375rem] text-muted">{g.note}</p>}
              </div>
              <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2 xl:grid-cols-3">
                {g.items.map((t) => (
                  <li key={t.name} className="flex items-start gap-2.5 text-[0.9375rem] leading-snug text-navy-900">
                    <Check size={16} strokeWidth={2.4} aria-hidden="true" className="mt-0.5 shrink-0 text-teal-600" />
                    {t.name}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <p className="mt-8 text-[0.9375rem] text-muted">
          Not sure which treatment you need? Book a consultation. Diagnosis comes first.
        </p>
      </div>
    </section>
  )
}
