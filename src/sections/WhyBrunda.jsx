import { clinic } from '../data/clinic'
import Reveal from '../components/Reveal'

// Every point below is drawn from information published on brundasclinic.com.
const reasons = [
  {
    title: 'Trained at central institutes',
    body: 'Dr. Meghana completed her MS ENT at VMMC & Safdarjung Hospital, New Delhi. Dr. Nagaraj trained in orthopaedics at AIIMS and served as Registrar at the Central Institute of Orthopaedics, Safdarjung Hospital.',
  },
  {
    title: 'Fellowship training in joints & arthroscopy',
    body: 'Arthroplasty and arthroscopy fellowships in the United Kingdom, Australia and India — FIKS (UK) and FIJR (Australia).',
  },
  {
    title: 'ENT and orthopaedics under one roof',
    body: 'Two specialities at a single address in Vijayanagar, so families can see the right specialist without crossing the city.',
  },
  {
    title: 'Diagnosis before treatment',
    body: 'Diagnostic nasal and throat endoscopy is available in the clinic, and every treatment plan starts with a careful examination.',
  },
  {
    title: 'Care for children too',
    body: 'Pediatric ENT care — including ear infections, tonsils, adenoids and foreign body removal — alongside pediatric orthopaedics and deformity correction.',
  },
]

export default function WhyBrunda() {
  return (
    <section aria-labelledby="why-title" className="relative overflow-hidden bg-navy-900 py-20 text-white sm:py-24 lg:py-32">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-4">
          <div className="lg:sticky lg:top-36">
            <p className="eyebrow text-teal-300">Why Brunda</p>
            <h2 id="why-title" className="mt-4 text-[2.2rem] leading-[1.1] sm:text-5xl">
              Specialist training, close to where you live.
            </h2>
            <p className="mt-6 max-w-sm text-[1.0625rem] leading-relaxed text-white/65">
              What patients can expect from the clinic — in plain terms.
            </p>
          </div>
        </Reveal>

        <ol className="lg:col-span-8">
          {reasons.map((r, i) => (
            <Reveal
              as="li"
              key={r.title}
              delay={i * 0.04}
              className="grid grid-cols-[3rem_1fr] gap-x-4 border-t border-white/15 py-8 sm:grid-cols-[5rem_1fr] sm:py-10"
            >
              <span className="font-serif text-[2rem] leading-none text-teal-300 sm:text-[2.75rem]" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className="font-sans text-lg font-semibold tracking-normal sm:text-xl">{r.title}</h3>
                <p className="mt-2.5 max-w-xl text-[1rem] leading-relaxed text-white/70">{r.body}</p>
              </div>
            </Reveal>
          ))}

          <Reveal as="li" className="border-t border-white/15 pt-8 sm:pl-[6rem]">
            <h3 className="eyebrow text-white/55">Affiliated hospitals</h3>
            <p className="mt-3 text-[1.0625rem] leading-relaxed text-white/85">
              {clinic.affiliatedHospitals.map((h, i) => (
                <span key={h}>
                  {h}
                  {i < clinic.affiliatedHospitals.length - 1 && (
                    <span className="mx-2.5 text-teal-300/70" aria-hidden="true">
                      /
                    </span>
                  )}
                  {i < clinic.affiliatedHospitals.length - 1 && <span className="sr-only">,</span>}
                </span>
              ))}
            </p>
          </Reveal>
        </ol>
      </div>
    </section>
  )
}
