import { Accessibility, Activity, Bone, Dumbbell, Footprints, Hand, PersonStanding, ShieldPlus } from 'lucide-react'
import { images } from '../data/images'
import Img from '../components/Img'
import Reveal from '../components/Reveal'
import AppointmentButton from '../components/appointment/AppointmentButton'

const conditions = [
  { icon: Bone, label: 'Knee & hip pain' },
  { icon: Activity, label: 'Ligament & meniscus tears' },
  { icon: Hand, label: 'Shoulder injuries' },
  { icon: Dumbbell, label: 'Sports injuries' },
  { icon: ShieldPlus, label: 'Fractures' },
  { icon: Accessibility, label: 'Arthritis' },
  { icon: PersonStanding, label: 'Back & spine problems' },
  { icon: Footprints, label: 'Heel & elbow pain' },
]

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
        <Reveal className="lg:col-span-5">
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden rounded-[2rem] bg-paper shadow-[0_30px_60px_-34px_rgba(15,37,71,0.45)] sm:aspect-[4/3] lg:aspect-[4/5]">
              <Img
                image={images.consultation}
                sizes="(min-width: 1024px) 40vw, 100vw"
                alt="Consultation room at Brunda clinic, Vijayanagar"
                className="size-full object-cover"
              />
            </div>
            <div className="absolute -bottom-5 right-5 rounded-2xl bg-white px-5 py-4 shadow-[0_18px_40px_-18px_rgba(15,37,71,0.4)] sm:right-8">
              <p className="text-xs text-muted">Consultations</p>
              <p className="text-[0.9375rem] font-semibold text-navy-900">Mon – Sat, 6 – 9 PM</p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.06} className="lg:col-span-7">
          <p className="eyebrow text-teal-700">Conditions we treat</p>
          <h2 id="about-title" className="mt-3 text-[2rem] leading-[1.12] text-navy-900 sm:text-[2.6rem]">
            Bone, joint &amp; spine care with a clear plan
          </h2>
          <p className="mt-4 max-w-xl text-[1.0625rem] leading-relaxed text-muted">
            Every visit starts with a careful examination. Dr. Nagaraj explains all your options, including
            non-surgical ones, before treatment.
          </p>

          <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {conditions.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex flex-col items-start gap-3 rounded-2xl bg-paper p-4 ring-1 ring-line-soft transition hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_16px_30px_-18px_rgba(31,91,216,0.45)]"
              >
                <span className="grid size-10 place-items-center rounded-xl bg-white text-teal-700 shadow-[0_6px_16px_-8px_rgba(31,91,216,0.45)]">
                  <Icon size={19} aria-hidden="true" />
                </span>
                <span className="text-[0.875rem] font-semibold leading-snug text-navy-900">{label}</span>
              </li>
            ))}
          </ul>

          <AppointmentButton size="lg" className="mt-8 max-sm:w-full">
            Book a consultation
          </AppointmentButton>
        </Reveal>
      </div>
    </section>
  )
}
