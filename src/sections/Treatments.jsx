import { ArrowRight, Check } from 'lucide-react'
import { specialities } from '../data/treatments'
import Reveal from '../components/Reveal'
import AppointmentButton from '../components/appointment/AppointmentButton'

const groups = specialities[0].groups

/** Every treatment visible at once — no tabs, no clicks needed. */
export default function Treatments() {
  return (
    <section id="treatments" aria-labelledby="treatments-title" className="bg-paper py-20 sm:py-24 lg:py-28">
      <div className="wrap">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="eyebrow text-teal-700">Treatments</p>
            <h2 id="treatments-title" className="mt-3 text-[2.2rem] leading-[1.08] text-navy-900 sm:text-5xl">
              What we treat
            </h2>
          </div>
          <p className="max-w-sm text-[1.0625rem] leading-relaxed text-muted">
            Orthopaedic treatments offered by Dr. Nagaraj M at the Vijayanagar clinic.
          </p>
        </Reveal>

        <div className="mt-10 gap-5 sm:columns-2 lg:mt-14 lg:columns-3">
          {groups.map((g) => (
            <Reveal
              key={g.title}
              className="mb-5 break-inside-avoid rounded-3xl bg-white p-6 ring-1 ring-line-soft sm:p-7"
            >
              <h3 className="text-xl text-navy-900 sm:text-[1.375rem]">{g.title}</h3>
              {g.note && <p className="mt-1 text-[0.9375rem] text-muted">{g.note}</p>}
              <ul className="mt-5 space-y-3">
                {g.items.map((t) => (
                  <li key={t.name} className="flex items-start gap-3 text-[0.9375rem] leading-snug text-navy-900">
                    <Check size={16} strokeWidth={2.4} aria-hidden="true" className="mt-0.5 shrink-0 text-teal-600" />
                    {t.name}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}

          <Reveal className="mb-5 break-inside-avoid rounded-3xl bg-navy-900 p-6 text-white sm:p-7">
            <p className="text-xl font-semibold tracking-[-0.02em] sm:text-[1.375rem]">Not sure which treatment you need?</p>
            <p className="mt-2 text-[0.9375rem] leading-relaxed text-white/65">
              Book a consultation. Diagnosis comes first.
            </p>
            <AppointmentButton variant="light" size="lg" className="mt-6 w-full">
              Book a consultation <ArrowRight size={17} aria-hidden="true" />
            </AppointmentButton>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
