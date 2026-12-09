import { clinic } from '../data/clinic'
import { images } from '../data/images'
import Img from '../components/Img'
import Reveal from '../components/Reveal'
import AppointmentButton from '../components/appointment/AppointmentButton'
import { buttonClass } from '../lib/buttonClass'

export default function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="px-2 pt-2 sm:px-3 sm:pt-3">
      <Reveal className="relative isolate overflow-hidden rounded-[2rem] bg-ink text-white sm:rounded-[2.5rem]">
        <div className="absolute inset-y-0 right-0 -z-10 hidden w-[45%] lg:block">
          <Img
            image={images.reception}
            alt=""
            sizes="45vw"
            className="size-full object-cover opacity-50 [mask-image:linear-gradient(to_right,transparent,black_45%)]"
          />
        </div>
        <div className="wrap py-16 sm:py-20 lg:py-24">
          <div className="max-w-2xl">
            <p className="eyebrow !bg-white/10 !text-white/70">Appointments</p>
            <h2 id="cta-title" className="mt-4 text-[2.2rem] leading-[1.08] sm:text-5xl">
              Book your consultation <span className="text-white/40">today</span>
            </h2>
            <p className="mt-4 max-w-lg text-[1.0625rem] leading-relaxed text-white/60">
              Monday to Saturday, 6:00 PM to 9:00 PM at MC Layout, Vijayanagar. The clinic will confirm your time.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <AppointmentButton size="lg" className="px-7">
                Book appointment <span aria-hidden="true" className="text-lg leading-none">+</span>
              </AppointmentButton>
              <a href={clinic.phoneHref} className={buttonClass({ variant: 'outline-light', size: 'lg' })}>
                Call {clinic.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
