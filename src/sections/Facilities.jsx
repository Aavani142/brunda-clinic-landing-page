import { images } from '../data/images'
import Img from '../components/Img'
import Reveal from '../components/Reveal'

// Facilities as listed on brundasclinic.com/about-us
const facilities = [
  'ENT & orthopaedic specialists',
  'Diagnostic facilities, including ENT endoscopy',
  'Minimally invasive surgical procedures',
  'Pediatric ENT & orthopaedic care',
  'Hearing & audiology services',
  'Arthroscopy & joint replacement support',
  'Rehabilitation & post-treatment care',
  'Personalised patient care plans',
]

const photos = [
  {
    image: images.reception,
    alt: 'Brunda clinic reception desk and waiting area with glass-walled consultation rooms behind',
    caption: 'Reception & waiting area',
    className: 'col-span-6 md:col-span-4 md:row-span-2 aspect-[4/3] md:aspect-auto',
    sizes: '(min-width: 768px) 60vw, 100vw',
  },
  {
    image: images.endoscopyRoom,
    alt: 'ENT procedure room with an endoscopy tower and examination chair',
    caption: 'ENT examination & endoscopy',
    className: 'col-span-3 md:col-span-2 aspect-[4/3]',
    sizes: '(min-width: 768px) 30vw, 50vw',
  },
  {
    image: images.consultation,
    alt: 'Bright consultation room with a desk and chairs at Brunda clinic',
    caption: 'Consultation room',
    className: 'col-span-3 md:col-span-2 aspect-[4/3]',
    sizes: '(min-width: 768px) 30vw, 50vw',
  },
  {
    image: images.lounge,
    alt: 'Patient waiting lounge with sofa and the clinic’s list of ENT and orthopaedic services on the wall',
    caption: 'Patient lounge',
    className: 'col-span-6 md:col-span-3 aspect-[16/10]',
    sizes: '(min-width: 768px) 45vw, 100vw',
  },
  {
    image: images.entrance,
    alt: 'Glass-panelled corridor leading to consultation rooms at Brunda clinic',
    caption: 'Consultation suites',
    className: 'col-span-6 md:col-span-3 aspect-[16/10]',
    sizes: '(min-width: 768px) 45vw, 100vw',
  },
]

export default function Facilities() {
  return (
    <section id="clinic" aria-labelledby="clinic-title" className="py-20 sm:py-24 lg:py-32">
      <div className="wrap">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow text-teal-700">The clinic</p>
            <h2 id="clinic-title" className="mt-4 text-[2.2rem] leading-[1.1] text-navy-900 sm:text-5xl">
              A clinic built around consultation
            </h2>
            <p className="mt-6 max-w-md text-[1.0625rem] leading-relaxed text-muted">
              The Vijayanagar centre has a reception and patient lounge, separate consultation rooms, and an ENT
              examination room equipped for endoscopy.
            </p>
          </Reveal>
          <Reveal delay={0.06} className="lg:col-span-7 lg:pt-12">
            <h3 className="eyebrow text-navy-900/55">Facilities &amp; services</h3>
            <ul className="mt-5 grid border-t border-line sm:grid-cols-2 sm:gap-x-10">
              {facilities.map((f) => (
                <li key={f} className="flex items-baseline gap-3 border-b border-line-soft py-3.5 text-[0.9375rem] text-navy-900">
                  <span className="size-1.5 shrink-0 translate-y-[-2px] rounded-full bg-teal-600" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-6 gap-3 sm:gap-4 lg:mt-20">
          {photos.map((p, i) => (
            <Reveal as="figure" key={p.caption} delay={(i % 3) * 0.05} className={`group relative overflow-hidden bg-paper ${p.className}`}>
              <Img
                image={p.image}
                sizes={p.sizes}
                alt={p.alt}
                className="size-full object-cover transition-transform duration-[1.2s] ease-out-soft group-hover:scale-[1.025]"
              />
              <figcaption className="absolute bottom-0 left-0 bg-white/95 px-3 py-1.5 text-xs font-medium text-navy-900 sm:px-4 sm:py-2">
                {p.caption}
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
