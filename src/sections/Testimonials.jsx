import { ArrowUpRight } from 'lucide-react'
import { clinic } from '../data/clinic'
import { testimonials } from '../data/testimonials'
import Reveal from '../components/Reveal'

export default function Testimonials() {
  const [featured, ...rest] = testimonials
  return (
    <section aria-labelledby="stories-title" className="border-y border-line bg-paper py-20 sm:py-24 lg:py-28">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <Reveal>
            <p className="eyebrow text-teal-700">Patient reviews</p>
            <h2 id="stories-title" className="mt-4 text-[2.2rem] leading-[1.1] text-navy-900 sm:text-5xl">
              In our patients’ words
            </h2>
          </Reveal>
          <a
            href={clinic.mapsLink}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 self-start border-b border-navy-900/25 pb-1 text-[0.9375rem] font-medium text-navy-900 hover:border-teal-600 sm:self-auto"
          >
            Read reviews on Google
            <ArrowUpRight size={16} aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>

        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-16">
          <Reveal as="figure" className={rest.length ? 'lg:col-span-6' : 'lg:col-span-10'}>
            <span className="block font-serif text-[5rem] leading-[0.6] text-teal-600" aria-hidden="true">
              “
            </span>
            <blockquote className="mt-4 font-serif text-[1.9rem] leading-[1.25] text-navy-900 sm:text-[2.4rem]">
              {featured.quote.replace(/…$/, '')}…
            </blockquote>
            <figcaption className="mt-8 flex items-center gap-3 text-[0.9375rem]">
              <span className="h-px w-8 bg-navy-900/40" aria-hidden="true" />
              <span className="font-semibold text-navy-900">{featured.name}</span>
              <span className="text-muted">· {featured.about} patient</span>
            </figcaption>
          </Reveal>

          {rest.length > 0 && (
          <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-6">
            {rest.map((t, i) => (
              <Reveal as="li" key={t.name} delay={i * 0.04} className="border-t border-line py-6">
                <figure>
                  <blockquote className="text-[1rem] leading-relaxed text-navy-900">“{t.quote}”</blockquote>
                  <figcaption className="mt-3 text-sm">
                    <span className="font-semibold text-navy-900">{t.name}</span>
                    <span className="text-muted"> · {t.about}</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </ul>
          )}
        </div>
        <p className="mt-10 text-xs text-muted">
          Excerpts from reviews shared by patients. Individual experiences vary.
        </p>
      </div>
    </section>
  )
}
