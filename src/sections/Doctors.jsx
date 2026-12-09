import { doctors } from '../data/doctors'
import Img from '../components/Img'
import Reveal from '../components/Reveal'
import AppointmentButton from '../components/appointment/AppointmentButton'

export default function Doctors() {
  return (
    <section id="doctors" aria-labelledby="doctors-title" className="bg-paper py-20 sm:py-24 lg:py-32">
      <div className="wrap">
        <Reveal className="flex flex-col justify-between gap-6 border-b border-line pb-10 md:flex-row md:items-end">
          <div>
            <p className="eyebrow text-teal-700">Our doctors</p>
            <h2 id="doctors-title" className="mt-4 max-w-2xl text-[2.2rem] leading-[1.1] text-navy-900 sm:text-5xl">
              Meet the surgeons behind your care
            </h2>
          </div>
          <p className="max-w-sm text-[0.9375rem] leading-relaxed text-muted">
            Both doctors consult at the Vijayanagar clinic. Their training and areas of focus are listed below.
          </p>
        </Reveal>

        <div className="divide-y divide-line">
          {doctors.map((d, i) => {
            const flip = i % 2 === 1
            return (
              <article
                key={d.id}
                aria-labelledby={`doc-${d.id}`}
                className="grid gap-10 py-14 md:grid-cols-12 md:gap-10 lg:gap-16 lg:py-20"
              >
                <Reveal className={`md:col-span-5 lg:col-span-4 ${flip ? 'md:order-2 md:col-start-8 lg:col-start-9' : ''}`}>
                  <div className="relative mx-auto max-w-sm md:max-w-none">
                    <div className="aspect-[4/5] overflow-hidden bg-paper-2">
                      <Img
                        image={d.image}
                        sizes="(min-width: 1024px) 30vw, (min-width: 768px) 40vw, 90vw"
                        alt={d.alt}
                        className="size-full object-cover object-top"
                      />
                    </div>
                    <span
                      className={`absolute -bottom-3 h-12 w-px bg-teal-600 ${flip ? '-left-3 md:-left-4' : '-right-3 md:-right-4'}`}
                      aria-hidden="true"
                    />
                  </div>
                </Reveal>

                <Reveal
                  delay={0.08}
                  className={`md:col-span-7 lg:col-span-8 ${flip ? 'md:order-1 md:col-start-1 md:row-start-1 lg:pr-8' : 'lg:pl-4'}`}
                >
                  <p className="eyebrow text-navy-900/55">{d.speciality}</p>
                  <h3 id={`doc-${d.id}`} className="mt-3 text-[2.2rem] leading-tight text-navy-900 sm:text-[2.75rem]">
                    {d.name}
                  </h3>
                  <p className="mt-2 text-[1.0625rem] font-medium text-teal-700">{d.role}</p>
                  <p className="mt-1 text-[0.9375rem] text-navy-900/75">{d.credentials}</p>

                  <div className="mt-7 max-w-2xl space-y-4 text-[1.0625rem] leading-relaxed text-muted">
                    {d.bio.map((p) => (
                      <p key={p.slice(0, 24)}>{p}</p>
                    ))}
                  </div>

                  <div className="mt-10 grid gap-10 border-t border-line pt-8 sm:grid-cols-2">
                    <div>
                      <h4 className="eyebrow text-navy-900/55">Training</h4>
                      <dl className="mt-4 space-y-4">
                        {d.training.map((t) => (
                          <div key={t.label}>
                            <dt className="text-[0.9375rem] font-semibold text-navy-900">
                              {t.label}
                              {t.year && <span className="ml-2 font-normal tabular-nums text-muted">{t.year}</span>}
                            </dt>
                            <dd className="mt-0.5 text-sm leading-relaxed text-muted">{t.detail}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                    <div>
                      <h4 className="eyebrow text-navy-900/55">Areas of focus</h4>
                      <ul className="mt-4 space-y-2.5">
                        {d.focus.map((f) => (
                          <li key={f} className="flex gap-3 text-[0.9375rem] leading-snug text-navy-900">
                            <span className="mt-[0.6rem] h-px w-3 shrink-0 bg-teal-600" aria-hidden="true" />
                            {f}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
                    <AppointmentButton prefill={{ speciality: d.speciality }}>
                      Book with {d.shortName}
                    </AppointmentButton>
                    <span className="text-sm text-muted">{d.experience}</span>
                  </div>
                </Reveal>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
