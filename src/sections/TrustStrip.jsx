import { Award, GraduationCap, Globe2, Hospital } from 'lucide-react'
import { clinic } from '../data/clinic'

const points = [
  { icon: GraduationCap, title: 'MS Orthopaedics', sub: 'AIIMS' },
  { icon: Globe2, title: 'FIKS (UK)', sub: 'Fellowship, United Kingdom' },
  { icon: Award, title: 'FIJR (Australia)', sub: 'Fellowship, Australia' },
  {
    icon: Hospital,
    title: 'Affiliated hospitals',
    sub: clinic.affiliatedHospitals.slice(0, 3).join(' · '),
  },
]

/** Credentials band directly below the hero — quick trust for ad visitors. */
export default function TrustStrip() {
  return (
    <section aria-label="Doctor credentials" className="bg-white text-navy-900">
      <ul className="wrap grid grid-cols-2 gap-3 py-6 sm:gap-4 lg:grid-cols-4 lg:py-8">
        {points.map(({ icon: Icon, title, sub }) => (
          <li key={title} className="flex items-start gap-3 rounded-2xl bg-paper p-4 ring-1 ring-line-soft">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white text-teal-700 shadow-[0_6px_16px_-8px_rgba(31,91,216,0.45)]">
              <Icon size={17} aria-hidden="true" />
            </span>
            <span>
              <span className="block text-[0.9375rem] font-semibold leading-snug">{title}</span>
              <span className="mt-0.5 block text-xs leading-snug text-muted">{sub}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}
