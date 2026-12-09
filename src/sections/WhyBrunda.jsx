import { clinic } from '../data/clinic'
import Reveal from '../components/Reveal'

// Every point below is drawn from information published on brundasclinic.com.
const reasons = [
  { title: 'Trained at AIIMS', body: 'MS Orthopaedics from AIIMS, then Registrar at the Central Institute of Orthopaedics, Safdarjung Hospital.' },
  { title: 'UK & Australia fellowships', body: 'Arthroplasty and arthroscopy fellowships: FIKS (UK) and FIJR (Australia).' },
  { title: 'Keyhole surgery', body: 'Arthroscopy for the knee, shoulder and hip, and robotic or computer-assisted joint replacement where suitable.' },
  { title: 'Diagnosis first', body: 'Every plan starts with a careful examination. All options, including non-surgical ones, are explained.' },
  { title: 'Care for children', body: 'Pediatric orthopaedics, including growth-related conditions and deformity correction.' },
  { title: 'Affiliated hospitals', body: clinic.affiliatedHospitals.join(', ') + '.' },
]

export default function WhyBrunda() {
  return (
    <section aria-labelledby="why-title" className="px-2 sm:px-3">
      <div className="relative overflow-hidden rounded-[2rem] bg-paper pb-28 pt-16 sm:rounded-[2.5rem] sm:pb-36 sm:pt-20 lg:pb-44 lg:pt-24">
        {/* Giant faded wordmark */}
        <p
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -bottom-[0.18em] select-none text-center text-[22vw] font-medium leading-none tracking-[-0.06em] text-white/80 lg:text-[17vw]"
        >
          Brunda
        </p>

        <div className="wrap relative">
          <Reveal className="grid gap-6 lg:grid-cols-2 lg:items-end">
            <div>
              <p className="eyebrow">Why Brunda</p>
              <h2 id="why-title" className="mt-4 text-[2.2rem] leading-[1.08] text-ink sm:text-5xl">
                Specialist training, <span className="text-ink/35">close to where you live</span>
              </h2>
            </div>
            <p className="max-w-md text-[1rem] leading-relaxed text-ink/60 lg:justify-self-end">
              What patients can expect from Dr. Nagaraj M and the Vijayanagar clinic.
            </p>
          </Reveal>

          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
            {reasons.map((r, i) => (
              <Reveal as="li" key={r.title} delay={(i % 3) * 0.04} className="rounded-3xl bg-white p-6 sm:p-7">
                <h3 className="text-lg font-medium tracking-[-0.02em] text-ink">{r.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink/60">{r.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
