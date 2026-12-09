import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { specialities } from '../data/treatments'
import Reveal from '../components/Reveal'
import AppointmentButton from '../components/appointment/AppointmentButton'
import { useAppointment } from '../components/appointment/AppointmentContext'

const groups = specialities[0].groups

// Short, patient-friendly labels for the category menu.
const shortTitle = {
  'Spine, sports & joint conditions': 'Spine, sports & joints',
  'Trauma & fracture care': 'Fractures & trauma',
}

export default function Treatments() {
  const { openAppointment } = useAppointment()
  const [active, setActive] = useState(0)
  const g = groups[active]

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
            Choose a category to see the treatments Dr. Nagaraj M offers.
          </p>
        </Reveal>

        <Reveal className="mt-10 overflow-hidden rounded-3xl bg-white shadow-[0_1px_2px_rgba(8,21,42,0.04),0_30px_60px_-40px_rgba(8,21,42,0.25)] ring-1 ring-line-soft lg:mt-14 lg:grid lg:grid-cols-[18rem_1fr]">
          {/* Category menu */}
          <div
            role="tablist"
            aria-label="Treatment categories"
            className="flex gap-2 overflow-x-auto border-b border-line-soft p-3 [scrollbar-width:none] lg:flex-col lg:gap-1 lg:overflow-visible lg:border-b-0 lg:border-r lg:bg-paper/40 lg:p-4"
          >
            {groups.map((grp, i) => {
              const selected = i === active
              return (
                <button
                  key={grp.title}
                  type="button"
                  role="tab"
                  id={`tt-${i}`}
                  aria-selected={selected}
                  aria-controls="tt-panel"
                  onClick={() => setActive(i)}
                  className={`flex shrink-0 items-center justify-between gap-4 whitespace-nowrap rounded-xl px-4 py-3 text-left text-[0.9375rem] font-medium transition-colors lg:whitespace-normal ${
                    selected ? 'bg-navy-900 text-white' : 'text-navy-900/70 hover:bg-paper hover:text-navy-900'
                  }`}
                >
                  {shortTitle[grp.title] ?? grp.title}
                  <span className={`hidden text-xs tabular-nums lg:inline ${selected ? 'text-white/60' : 'text-navy-900/40'}`}>
                    {grp.items.length}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Selected category */}
          <div id="tt-panel" role="tabpanel" aria-labelledby={`tt-${active}`} className="p-6 sm:p-8 lg:p-10">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex flex-col justify-between gap-4 border-b border-line-soft pb-6 sm:flex-row sm:items-end">
                  <div>
                    <h3 className="text-2xl text-navy-900 sm:text-[1.75rem]">{g.title}</h3>
                    {g.note && <p className="mt-1.5 text-[0.9375rem] text-muted">{g.note}</p>}
                  </div>
                  <AppointmentButton size="sm" variant="outline" className="self-start sm:self-auto">
                    Enquire <ArrowRight size={15} aria-hidden="true" />
                  </AppointmentButton>
                </div>

                <ul className="grid sm:grid-cols-2 sm:gap-x-8">
                  {g.items.map((t) => (
                    <li key={t.name} className="border-b border-line-soft last:border-b-0 sm:[&:nth-last-child(2):nth-child(odd)]:border-b-0">
                      <button
                        type="button"
                        aria-haspopup="dialog"
                        onClick={() => openAppointment()}
                        className="group flex w-full items-start justify-between gap-4 py-4 text-left sm:py-5"
                      >
                        <span>
                          <span className="block text-base font-semibold leading-snug text-navy-900 transition-colors group-hover:text-teal-700">
                            {t.name}
                          </span>
                          <span className="mt-1 hidden text-[0.9375rem] leading-relaxed text-muted sm:block">{t.desc}</span>
                        </span>
                        <ArrowUpRight
                          size={17}
                          aria-hidden="true"
                          className="mt-0.5 shrink-0 text-navy-900/25 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-teal-700"
                        />
                        <span className="sr-only">Enquire about {t.name}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>

        {/* Bottom CTA */}
        <Reveal className="mt-6 flex flex-col items-start justify-between gap-5 rounded-3xl bg-navy-900 px-6 py-7 text-white sm:flex-row sm:items-center sm:px-10">
          <div>
            <p className="text-xl font-semibold tracking-[-0.02em] sm:text-2xl">Not sure which treatment you need?</p>
            <p className="mt-1 text-[0.9375rem] text-white/65">Book a consultation. Diagnosis comes first.</p>
          </div>
          <AppointmentButton variant="light" size="lg" className="max-sm:w-full">
            Book a consultation <ArrowRight size={17} aria-hidden="true" />
          </AppointmentButton>
        </Reveal>
      </div>
    </section>
  )
}
