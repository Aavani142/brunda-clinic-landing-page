import { specialities } from '../data/treatments'
import { images } from '../data/images'
import Img from '../components/Img'
import Reveal from '../components/Reveal'

const groups = specialities[0].groups
const byTitle = Object.fromEntries(groups.map((g) => [g.title, g]))
const left = ['Arthroscopy', 'Trauma & fracture care'].map((t) => byTitle[t])
const right = ['Joint replacement', 'Spine, sports & joint conditions', 'Children & deformity'].map((t) => byTitle[t])

function Group({ g }) {
  return (
    <div>
      <h3 className="flex items-center gap-2.5 text-lg font-medium tracking-[-0.02em] text-ink">
        <span aria-hidden="true" className="size-2.5 rounded-full bg-ember ring-4 ring-ember/25" />
        {g.title}
      </h3>
      <ul className="mt-3 space-y-1.5 pl-5 text-[0.875rem] leading-snug text-ink/60">
        {g.items.map((t) => (
          <li key={t.name}>{t.name}</li>
        ))}
      </ul>
    </div>
  )
}

/** All treatments visible around a central image. No tabs, no clicks. */
export default function Treatments() {
  return (
    <section id="treatments" aria-labelledby="treatments-title" className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28">
      <div className="wrap">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">Treatments</p>
          <h2 id="treatments-title" className="mt-4 text-[2.2rem] leading-[1.08] text-ink sm:text-5xl">
            Orthopaedic care for <span className="text-ink/35">every</span> stage
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-[1fr_minmax(0,24rem)_1fr] lg:items-center lg:gap-12">
          {/* Center image with soft glow and rings */}
          <Reveal className="relative mx-auto w-full max-w-[20rem] lg:order-2 lg:max-w-none">
            <div aria-hidden="true" className="absolute inset-[-30%] rounded-full border border-black/[0.05]" />
            <div aria-hidden="true" className="absolute inset-[-15%] rounded-full border border-black/[0.06]" />
            <div aria-hidden="true" className="absolute inset-0 scale-110 rounded-full bg-teal-300/40 blur-3xl" />
            <div className="relative aspect-square overflow-hidden rounded-full ring-8 ring-white">
              <Img
                image={images.anatomy}
                sizes="(min-width: 1024px) 24rem, 20rem"
                alt="Anatomical models of the knee, spine and pelvis at Brunda clinic"
                className="size-full object-cover"
              />
            </div>
          </Reveal>

          <div className="grid gap-10 sm:grid-cols-2 lg:order-1 lg:grid-cols-1 lg:text-right lg:[&_h3]:flex-row-reverse lg:[&_ul]:pl-0 lg:[&_ul]:pr-5">
            {left.map((g) => (
              <Reveal key={g.title}>
                <Group g={g} />
              </Reveal>
            ))}
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:order-3 lg:grid-cols-1">
            {right.map((g) => (
              <Reveal key={g.title}>
                <Group g={g} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
