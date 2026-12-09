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
    <section aria-label="Doctor credentials" className="border-b border-line bg-white text-navy-900">
      <ul className="wrap grid grid-cols-2 gap-x-4 gap-y-6 py-7 lg:grid-cols-4 lg:gap-8 lg:py-8">
        {points.map(({ icon: Icon, title, sub }) => (
          <li key={title} className="flex items-start gap-3">
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-paper text-teal-700">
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
