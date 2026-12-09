import { useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { countTreatments, specialities } from '../data/treatments'
import Reveal from '../components/Reveal'
import AppointmentButton from '../components/appointment/AppointmentButton'
import { useAppointment } from '../components/appointment/AppointmentContext'

export default function Treatments({ activeTab, setActiveTab }) {
  const { openAppointment } = useAppointment()
  const tabRefs = useRef({})
  const current = specialities.find((s) => s.id === activeTab) ?? specialities[0]

  const onKeyDown = (e) => {
    const i = specialities.findIndex((s) => s.id === current.id)
    let next = null
    if (e.key === 'ArrowRight') next = specialities[(i + 1) % specialities.length]
    if (e.key === 'ArrowLeft') next = specialities[(i - 1 + specialities.length) % specialities.length]
    if (e.key === 'Home') next = specialities[0]
    if (e.key === 'End') next = specialities[specialities.length - 1]
    if (next) {
      e.preventDefault()
      setActiveTab(next.id)
      tabRefs.current[next.id]?.focus()
    }
  }

  return (
    <section id="treatments" aria-labelledby="treatments-title" className="py-20 sm:py-24 lg:py-32">
      <div className="wrap">
        <Reveal className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow text-teal-700">Treatments &amp; services</p>
            <h2 id="treatments-title" className="mt-4 text-[2.2rem] leading-[1.1] text-navy-900 sm:text-5xl">
              What we treat
            </h2>
            <p className="mt-5 max-w-xl text-[1.0625rem] leading-relaxed text-muted">
              An overview of the conditions and procedures handled by Brunda’s specialists. Your doctor will explain
              which options suit you after an examination.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Choose a speciality"
            className="flex border-b border-line lg:col-span-5 lg:justify-end"
            onKeyDown={onKeyDown}
          >
            {specialities.map((s) => {
              const selected = s.id === current.id
              return (
                <button
                  key={s.id}
                  ref={(el) => (tabRefs.current[s.id] = el)}
                  role="tab"
                  id={`tab-${s.id}`}
                  aria-selected={selected}
                  aria-controls={`panel-${s.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveTab(s.id)}
                  className={`relative -mb-px flex-1 border-b-2 px-2 pb-4 pt-2 text-left transition-colors lg:flex-none lg:px-6 ${
                    selected ? 'border-navy-900 text-navy-900' : 'border-transparent text-navy-900/50 hover:text-navy-900'
                  }`}
                >
                  <span className="block font-serif text-2xl sm:text-[1.7rem]">{s.name}</span>
                  <span className="mt-0.5 block text-xs tabular-nums text-muted">
                    {countTreatments(s)} treatments · {s.longName}
                  </span>
                </button>
              )
            })}
          </div>
        </Reveal>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current.id}
            role="tabpanel"
            id={`panel-${current.id}`}
            aria-labelledby={`tab-${current.id}`}
            tabIndex={0}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-12 focus-visible:outline-offset-8 lg:mt-16"
          >
            <div className="space-y-14 lg:space-y-16">
              {current.groups.map((g, gi) => (
                <div key={g.title} className="grid gap-6 lg:grid-cols-12 lg:gap-10">
                  <div className="lg:col-span-3">
                    <div className="lg:sticky lg:top-32">
                      <p className="text-xs font-semibold tabular-nums text-teal-700">
                        {String(gi + 1).padStart(2, '0')}
                      </p>
                      <h3 className="mt-2 text-[1.6rem] leading-tight text-navy-900">{g.title}</h3>
                      {g.note && <p className="mt-2 text-sm leading-relaxed text-muted">{g.note}</p>}
                    </div>
                  </div>
                  <ul className="grid border-t border-line sm:grid-cols-2 sm:gap-x-10 lg:col-span-9">
                    {g.items.map((t) => (
                      <li key={t.name} className="border-b border-line-soft">
                        <button
                          type="button"
                          aria-haspopup="dialog"
                          onClick={() => openAppointment({ speciality: current.value, treatment: t.name })}
                          className="group flex w-full items-start justify-between gap-4 py-5 text-left"
                        >
                          <span>
                            <span className="block text-[1.0625rem] font-medium leading-snug text-navy-900 transition-colors group-hover:text-teal-700">
                              {t.name}
                            </span>
                            <span className="mt-1.5 block text-[0.9375rem] leading-relaxed text-muted">{t.desc}</span>
                          </span>
                          <ArrowUpRight
                            size={17}
                            aria-hidden="true"
                            className="mt-1 shrink-0 text-navy-900/25 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-teal-700"
                          />
                          <span className="sr-only">— enquire about this treatment</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-16 flex flex-col gap-6 border border-line bg-paper px-6 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-10">
              <div>
                <p className="font-serif text-2xl text-navy-900">Not sure which treatment you need?</p>
                <p className="mt-1.5 text-[0.9375rem] text-muted">
                  Book a consultation with {current.doctor} — diagnosis comes first.
                </p>
              </div>
              <AppointmentButton prefill={{ speciality: current.value }} className="shrink-0">
                Book {current.name === 'ENT' ? 'an ENT' : 'an orthopaedic'} consultation
              </AppointmentButton>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
