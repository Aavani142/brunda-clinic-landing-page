import { Activity, ArrowRight, Baby, Bone, Check, HeartPulse, Scan } from 'lucide-react'
import { specialities } from '../data/treatments'
import Reveal from '../components/Reveal'
import AppointmentButton from '../components/appointment/AppointmentButton'

const groups = specialities[0].groups

const look = {
  Arthroscopy: { icon: Scan, tint: 'bg-[#eef5ff]', chip: 'bg-white text-teal-700' },
  'Joint replacement': { icon: Bone, tint: 'bg-[#f0f7f4]', chip: 'bg-white text-[#1f8a5b]' },
  'Trauma & fracture care': { icon: HeartPulse, tint: 'bg-[#fff4ec]', chip: 'bg-white text-ember' },
  'Spine, sports & joint conditions': { icon: Activity, tint: 'bg-[#f3f1ff]', chip: 'bg-white text-[#5b4fd6]' },
  'Children & deformity': { icon: Baby, tint: 'bg-[#fff2f6]', chip: 'bg-white text-[#c2416f]' },
}

/** Every treatment visible at once — no tabs, no clicks needed. */
export default function Treatments() {
  return (
    <section id="treatments" aria-labelledby="treatments-title" className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="wrap">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow text-teal-700">Treatments</p>
          <h2 id="treatments-title" className="mt-3 text-[2.2rem] leading-[1.08] text-navy-900 sm:text-5xl">
            What we treat
          </h2>
          <p className="mt-4 text-[1.0625rem] leading-relaxed text-muted">
            Complete orthopaedic care by Dr. Nagaraj M at the Vijayanagar clinic.
          </p>
        </Reveal>

        <div className="mt-12 gap-5 sm:columns-2 lg:mt-14 lg:columns-3">
          {groups.map((g) => {
            const { icon: Icon, tint, chip } = look[g.title] ?? look.Arthroscopy
            return (
              <Reveal key={g.title} className={`mb-5 break-inside-avoid rounded-[1.75rem] p-6 sm:p-7 ${tint}`}>
                <div className="flex items-center gap-3.5">
                  <span className={`grid size-12 shrink-0 place-items-center rounded-2xl shadow-[0_8px_20px_-10px_rgba(15,37,71,0.35)] ${chip}`}>
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-semibold leading-snug tracking-[-0.01em] text-navy-900 sm:text-xl">{g.title}</h3>
                </div>
                {g.note && <p className="mt-3 text-[0.9375rem] text-muted">{g.note}</p>}
                <ul className="mt-5 space-y-2.5">
                  {g.items.map((t) => (
                    <li key={t.name} className="flex items-start gap-2.5 text-[0.9375rem] leading-snug text-navy-900">
                      <span className="mt-px grid size-[1.125rem] shrink-0 place-items-center rounded-full bg-white text-teal-700">
                        <Check size={12} strokeWidth={3} aria-hidden="true" />
                      </span>
                      {t.name}
                    </li>
                  ))}
                </ul>
              </Reveal>
            )
          })}

          <Reveal className="mb-5 break-inside-avoid rounded-[1.75rem] bg-gradient-to-br from-teal-700 to-[#3b82f6] p-6 text-white sm:p-7">
            <p className="text-xl font-semibold tracking-[-0.02em] sm:text-[1.375rem]">Not sure which treatment you need?</p>
            <p className="mt-2 text-[0.9375rem] leading-relaxed text-white/80">
              Book a consultation and get a clear diagnosis first.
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
