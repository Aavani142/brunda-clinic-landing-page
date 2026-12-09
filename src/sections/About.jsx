import { ArrowRight } from 'lucide-react'
import { images } from '../data/images'
import Img from '../components/Img'
import Reveal from '../components/Reveal'

const conditions = [
  'Knee & hip pain',
  'Ligament & meniscus tears',
  'Shoulder injuries & dislocation',
  'Sports injuries',
  'Fractures',
  'Arthritis',
  'Back & spine problems',
  'Heel & elbow pain',
]

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="py-20 sm:py-24 lg:py-32">
      <div className="wrap">
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow text-teal-700">Orthopaedics at Brunda</p>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">
              17th Cross Road, MC Layout, Vijayanagar, Bengaluru.
            </p>
          </Reveal>
          <Reveal className="lg:col-span-8" delay={0.05}>
            <h2 id="about-title" className="text-[2rem] leading-[1.15] text-navy-900 sm:text-[2.6rem] lg:text-[2.9rem]">
              Bone, joint and spine care with a simple aim: accurate diagnosis, honest advice and a clear plan.
            </h2>
            <div className="mt-8 grid gap-6 text-[1.0625rem] leading-relaxed text-muted sm:grid-cols-2 sm:gap-10">
              <p>
                Patients are seen by Dr. Nagaraj M, an AIIMS-trained orthopaedic surgeon with fellowships in joint
                replacement and arthroscopy from the UK and Australia.
              </p>
              <p>
                Whether it is a sports injury, a fracture or long-standing knee pain, the approach is the same:
                listen, examine carefully and explain every option before treatment.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-20 grid gap-12 md:grid-cols-2 md:items-center md:gap-16 lg:mt-28">
          <Reveal>
            <div className="aspect-[4/3] overflow-hidden rounded-3xl bg-paper">
              <Img
                image={images.anatomy}
                sizes="(min-width: 768px) 45vw, 100vw"
                alt="Anatomical models of the knee, spine and pelvis on a counter at Brunda clinic"
                className="size-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <h3 className="text-[1.9rem] leading-tight text-navy-900 sm:text-[2.2rem]">Common reasons to visit</h3>
            <ul className="mt-6 grid gap-x-8 border-t border-line sm:grid-cols-2">
              {conditions.map((c) => (
                <li key={c} className="flex items-baseline gap-3 border-b border-line-soft py-3.5 text-[1rem] text-navy-900">
                  <span className="size-1.5 shrink-0 translate-y-[-2px] rounded-full bg-teal-600" aria-hidden="true" />
                  {c}
                </li>
              ))}
            </ul>
            <a
              href="#treatments"
              className="group mt-8 inline-flex items-center gap-2 border-b border-navy-900/25 pb-1 text-[0.9375rem] font-medium text-navy-900 transition-colors hover:border-teal-600"
            >
              View all treatments
              <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
