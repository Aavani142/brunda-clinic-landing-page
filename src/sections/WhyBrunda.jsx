import { Baby, GraduationCap, Globe2, Hospital, Microscope, Stethoscope } from 'lucide-react'
import { clinic } from '../data/clinic'
import Reveal from '../components/Reveal'

// Every point below is drawn from information published on brundasclinic.com.
const reasons = [
  {
    icon: GraduationCap,
    title: 'Trained at AIIMS',
    body: 'MS Orthopaedics from AIIMS, then Registrar at the Central Institute of Orthopaedics, Safdarjung Hospital, New Delhi.',
  },
  {
    icon: Globe2,
    title: 'International fellowships',
    body: 'Arthroplasty and arthroscopy fellowships in the UK, Australia and India: FIKS (UK) and FIJR (Australia).',
  },
  {
    icon: Microscope,
    title: 'Keyhole & modern joint replacement',
    body: 'Arthroscopy for the knee, shoulder and hip, and robotic or computer-assisted knee and hip replacement where suitable.',
  },
  {
    icon: Stethoscope,
    title: 'Diagnosis before treatment',
    body: 'Every plan starts with a careful examination, and all options, including non-surgical ones, are explained first.',
  },
  {
    icon: Baby,
    title: 'Care for children too',
    body: 'Pediatric orthopaedics, including growth-related conditions and deformity correction.',
  },
  {
    icon: Hospital,
    title: 'Affiliated hospitals',
    body: clinic.affiliatedHospitals.join(', ') + '.',
  },
]

export default function WhyBrunda() {
  return (
    <section aria-labelledby="why-title" className="relative overflow-hidden bg-paper py-20 sm:py-24 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 size-[32rem] rounded-full bg-[#d6e7ff]/60 blur-3xl"
      />
      <div className="wrap relative">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow text-teal-700">Why Brunda</p>
          <h2 id="why-title" className="mt-3 text-[2.2rem] leading-[1.1] text-navy-900 sm:text-5xl">
            Specialist training, close to where you live.
          </h2>
        </Reveal>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:mt-14 lg:grid-cols-3">
          {reasons.map(({ icon: Icon, title, body }, i) => (
            <Reveal
              as="li"
              key={title}
              delay={(i % 3) * 0.05}
              className="rounded-[1.75rem] bg-white p-6 shadow-[0_1px_2px_rgba(15,37,71,0.04),0_20px_40px_-30px_rgba(15,37,71,0.35)] transition hover:-translate-y-0.5 sm:p-7"
            >
              <span className="grid size-12 place-items-center rounded-2xl bg-teal-100 text-teal-700">
                <Icon size={21} aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-sans text-lg font-semibold tracking-normal text-navy-900">{title}</h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{body}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
