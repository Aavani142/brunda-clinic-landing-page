import Reveal from '../components/Reveal'
import { useAppointment } from '../components/appointment/AppointmentContext'

const conditions = [
  { title: 'Knee pain', body: 'Worn cartilage, arthritis or pain after an old injury.' },
  { title: 'Ligament & meniscus tears', body: 'ACL, PCL and meniscus injuries from sport or a twist.' },
  { title: 'Shoulder problems', body: 'Rotator cuff tears, stiffness or a shoulder that dislocates.' },
  { title: 'Hip pain', body: 'Arthritis, impingement or difficulty walking.' },
  { title: 'Sports injuries', body: 'Sprains, tears and getting back to play safely.' },
  { title: 'Fractures', body: 'Broken bones, complex fractures and revision surgery.' },
  { title: 'Back & spine', body: 'Disc problems, spinal deformity and spine injuries.' },
  { title: 'Heel & elbow pain', body: 'Plantar fasciitis, tennis elbow and tendon overuse.' },
]

export default function About() {
  const { openAppointment } = useAppointment()
  return (
    <section id="about" aria-labelledby="about-title" className="px-2 pt-2 sm:px-3 sm:pt-3">
      <div className="rounded-[2rem] bg-paper py-16 sm:rounded-[2.5rem] sm:py-20 lg:py-24">
        <div className="wrap">
          <Reveal className="text-center">
            <p className="eyebrow">Conditions</p>
            <h2 id="about-title" className="mx-auto mt-4 max-w-2xl text-[2rem] leading-[1.1] text-ink sm:text-[2.75rem]">
              What patients come to us with
            </h2>
          </Reveal>

          <ul className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
            {conditions.map((c, i) => (
              <Reveal as="li" key={c.title} delay={(i % 4) * 0.04}>
                <button
                  type="button"
                  aria-haspopup="dialog"
                  onClick={() => openAppointment()}
                  className="group flex h-full w-full flex-col justify-between gap-8 rounded-3xl bg-white p-6 text-left transition hover:-translate-y-0.5 hover:shadow-[0_20px_40px_-24px_rgba(0,0,0,0.35)]"
                >
                  <span className="flex items-start justify-between gap-4">
                    <span className="text-lg font-medium leading-snug tracking-[-0.02em] text-ink">{c.title}</span>
                    <span
                      aria-hidden="true"
                      className="grid size-8 shrink-0 place-items-center rounded-full bg-paper text-ink transition group-hover:bg-brand group-hover:text-white"
                    >
                      ↗
                    </span>
                  </span>
                  <span className="text-[0.875rem] leading-relaxed text-ink/60">{c.body}</span>
                  <span className="sr-only">Book a consultation for {c.title}</span>
                </button>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
