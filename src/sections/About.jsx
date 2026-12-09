import { ArrowRight } from 'lucide-react'
import { images } from '../data/images'
import Img from '../components/Img'
import Reveal from '../components/Reveal'

const specialities = [
  {
    no: '01',
    tab: 'ent',
    title: 'Ear, Nose & Throat',
    lead: 'Dr. Meghana Janardhan · MS ENT',
    body: 'Diagnosis and treatment for the ear, nose, throat, head and neck — in adults and children — with diagnostic endoscopy at the clinic.',
    common: ['Sinusitis & allergies', 'Ear pain & discharge', 'Hearing problems', 'Vertigo', 'Tonsils & adenoids', 'Hoarse voice'],
    image: images.endoscopyUnit,
    alt: 'ENT endoscopy unit with monitor in a treatment room at Brunda clinic',
    ratio: 'aspect-[4/5]',
  },
  {
    no: '02',
    tab: 'ortho',
    title: 'Orthopaedics',
    lead: 'Dr. Nagaraj M · MS Orthopaedics (AIIMS)',
    body: 'Care for bones, joints and the spine — from sports injuries and fractures to arthroscopy and joint replacement.',
    common: ['Knee & hip pain', 'Ligament & meniscus tears', 'Shoulder injuries', 'Fractures', 'Back & spine problems', 'Heel & elbow pain'],
    image: images.anatomy,
    alt: 'Anatomical models of the knee, spine and pelvis on a counter at Brunda clinic',
    ratio: 'aspect-[4/3]',
  },
]

export default function About({ onSelectSpeciality }) {
  return (
    <section id="specialities" aria-labelledby="about-title" className="py-20 sm:py-24 lg:py-32">
      <div className="wrap">
        {/* Introduction */}
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow text-teal-700">About Brunda</p>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">
              Brunda Advanced Orthopaedics &amp; ENT Centre, 17th Cross Road, MC Layout, Vijayanagar.
            </p>
          </Reveal>
          <Reveal className="lg:col-span-8" delay={0.05}>
            <h2 id="about-title" className="text-[2rem] leading-[1.15] text-navy-900 sm:text-[2.6rem] lg:text-[2.9rem]">
              Two specialists, one clinic — and a simple aim: accurate diagnosis, ethical treatment and care that
              puts the patient first.
            </h2>
            <div className="mt-8 grid gap-6 text-[1.0625rem] leading-relaxed text-muted sm:grid-cols-2 sm:gap-10">
              <p>
                Brunda is a specialist centre for ENT and orthopaedic care in Vijayanagar, Bengaluru. Patients are
                seen by surgeons trained at leading central institutes, including AIIMS and Safdarjung Hospital,
                New Delhi.
              </p>
              <p>
                Whether it is a blocked nose that won’t clear, a child’s recurring ear infection, a sports injury or
                long-standing knee pain, the aim is the same: listen, examine carefully and explain a clear plan.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Specialities */}
        <div className="mt-20 grid gap-16 md:grid-cols-2 md:gap-10 lg:mt-28 lg:gap-16">
          {specialities.map((s, i) => (
            <Reveal key={s.no} delay={i * 0.08} className={i === 1 ? 'md:pt-24' : ''}>
              <article aria-labelledby={`spec-${s.tab}`}>
                <div className={`${s.ratio} overflow-hidden bg-paper`}>
                  <Img
                    image={s.image}
                    sizes="(min-width: 768px) 45vw, 100vw"
                    alt={s.alt}
                    className="size-full object-cover"
                  />
                </div>
                <div className="mt-7 flex items-baseline gap-4">
                  <span className="text-xs font-semibold tabular-nums text-teal-700">{s.no}</span>
                  <div>
                    <h3 id={`spec-${s.tab}`} className="text-[1.9rem] leading-tight text-navy-900 sm:text-[2.2rem]">
                      {s.title}
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-navy-900/70">{s.lead}</p>
                  </div>
                </div>
                <div className="pl-8">
                  <p className="mt-4 text-[1.0625rem] leading-relaxed text-muted">{s.body}</p>
                  <p className="mt-6 eyebrow text-navy-900/50">Common reasons to visit</p>
                  <ul className="mt-3 flex flex-wrap gap-x-1 gap-y-1.5 text-[0.9375rem] text-navy-900">
                    {s.common.map((c) => (
                      <li key={c} className="after:mx-2 after:text-navy-900/25 after:content-['/'] last:after:content-none">
                        {c}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#treatments"
                    onClick={() => onSelectSpeciality?.(s.tab)}
                    className="group mt-8 inline-flex items-center gap-2 border-b border-navy-900/25 pb-1 text-[0.9375rem] font-medium text-navy-900 transition-colors hover:border-teal-600"
                  >
                    View {s.title === 'Orthopaedics' ? 'orthopaedic' : 'ENT'} treatments
                    <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
