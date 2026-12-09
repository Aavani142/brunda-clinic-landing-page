import { Activity, ArrowRight, Baby, Bone, HeartPulse, Scan } from 'lucide-react'
import { specialities } from '../data/treatments'
import Reveal from '../components/Reveal'
import AppointmentButton from '../components/appointment/AppointmentButton'
import { useAppointment } from '../components/appointment/AppointmentContext'

const groupIcons = {
  Arthroscopy: Scan,
  'Joint replacement': Bone,
  'Trauma & fracture care': HeartPulse,
  'Spine, sports & joint conditions': Activity,
  'Children & deformity': Baby,
}

export default function Treatments() {
  const { openAppointment } = useAppointment()
  const ortho = specialities[0]

  return (
    <section id="treatments" aria-labelledby="treatments-title" className="bg-paper py-20 sm:py-24 lg:py-28">
      <div className="wrap">
        <Reveal className="max-w-2xl">
          <p className="eyebrow text-teal-700">Treatments &amp; services</p>
          <h2 id="treatments-title" className="mt-4 text-[2.2rem] leading-[1.1] text-navy-900 sm:text-5xl">
            Orthopaedic treatments
          </h2>
          <p className="mt-5 text-[1.0625rem] leading-relaxed text-muted">
            Conditions and procedures handled by Dr. Nagaraj M. Tap any treatment to enquire — the doctor will
            explain which options suit you after an examination.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:gap-5 md:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {ortho.groups.map((g, i) => {
            const Icon = groupIcons[g.title] ?? Bone
            return (
              <Reveal
                key={g.title}
                delay={(i % 3) * 0.05}
                className="flex flex-col rounded-2xl bg-white p-6 shadow-[0_1px_0_rgba(8,21,42,0.04)] ring-1 ring-line-soft transition-shadow hover:shadow-[0_24px_50px_-28px_rgba(8,21,42,0.35)] sm:p-7"
              >
                <div className="flex items-center gap-3.5">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-teal-100 text-teal-700">
                    <Icon size={21} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-sans text-lg font-semibold leading-snug tracking-normal text-navy-900">{g.title}</h3>
                    <p className="text-xs text-muted">{g.items.length} treatments</p>
                  </div>
                </div>
                {g.note && <p className="mt-4 text-[0.9375rem] leading-relaxed text-muted">{g.note}</p>}
                <ul className="mt-5 flex flex-wrap gap-2">
                  {g.items.map((t) => (
                    <li key={t.name}>
                      <button
                        type="button"
                        aria-haspopup="dialog"
                        title={t.desc}
                        onClick={() => openAppointment()}
                        className="rounded-full border border-line bg-white px-3 py-1.5 text-left text-[0.8125rem] leading-snug text-navy-900 transition-colors hover:border-teal-600 hover:bg-teal-100/50 hover:text-teal-800"
                      >
                        {t.name}
                      </button>
                    </li>
                  ))}
                </ul>
              </Reveal>
            )
          })}

          {/* CTA card */}
          <Reveal
            delay={0.1}
            className="flex flex-col justify-between rounded-2xl bg-navy-900 p-6 text-white sm:p-7"
          >
            <div>
              <p className="font-serif text-[1.75rem] leading-tight">Not sure which treatment you need?</p>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-white/70">
                Book a consultation with Dr. Nagaraj M — diagnosis comes first.
              </p>
            </div>
            <AppointmentButton variant="light" size="lg" className="mt-8 w-full">
              Book a consultation <ArrowRight size={17} aria-hidden="true" />
            </AppointmentButton>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
