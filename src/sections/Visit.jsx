import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { clinic } from '../data/clinic'
import { WhatsAppIcon } from '../components/BrandIcons'
import Reveal from '../components/Reveal'

/** Defers the Google Maps iframe until the section is near the viewport. */
function LazyMap() {
  const ref = useRef(null)
  const [show, setShow] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShow(true)
          io.disconnect()
        }
      },
      { rootMargin: '400px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={ref} className="relative h-full min-h-[20rem] bg-paper-2">
      {show && (
        <iframe
          title="Map showing Brunda Advanced Orthopaedics & ENT Centre in Vijayanagar, Bengaluru"
          src={clinic.mapEmbed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 size-full border-0 grayscale-[35%]"
        />
      )}
    </div>
  )
}

export default function Visit() {
  const a = clinic.address
  return (
    <section id="visit" aria-labelledby="visit-title" className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow text-teal-700">Visit the clinic</p>
          <h2 id="visit-title" className="mt-4 max-w-3xl text-[2.2rem] leading-[1.1] text-navy-900 sm:text-5xl">
            Find us in MC Layout, Vijayanagar
          </h2>
        </Reveal>

        <div className="mt-12 grid overflow-hidden rounded-[2rem] bg-white shadow-[0_30px_60px_-40px_rgba(15,37,71,0.35)] ring-1 ring-line-soft lg:grid-cols-12">
          <div className="order-2 lg:order-1 lg:col-span-7">
            <LazyMap />
          </div>

          <div className="order-1 divide-y divide-line-soft lg:order-2 lg:col-span-5">
            <div className="p-6 sm:p-8">
              <h3 className="eyebrow flex items-center gap-2 text-navy-900/55">
                <MapPin size={14} aria-hidden="true" /> Address
              </h3>
              <address className="mt-3 text-[1.0625rem] not-italic leading-relaxed text-navy-900">
                {clinic.name}
                <br />
                {a.street},
                <br />
                {a.area},
                <br />
                {a.city}, {a.state} {a.pin}
              </address>
              <a
                href={clinic.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-4 inline-flex items-center gap-1.5 border-b border-navy-900/25 pb-0.5 text-[0.9375rem] font-medium text-navy-900 hover:border-teal-600"
              >
                Get directions
                <ArrowUpRight size={15} aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                <span className="sr-only">(opens Google Maps in a new tab)</span>
              </a>
            </div>

            <div className="p-6 sm:p-8">
              <h3 className="eyebrow text-navy-900/55">Consultation hours</h3>
              <table className="mt-3 w-full text-[0.9375rem]">
                <caption className="sr-only">Clinic consultation hours</caption>
                <tbody>
                  {clinic.hours.map((h) => (
                    <tr key={h.days} className="align-baseline">
                      <th scope="row" className="py-1.5 pr-4 text-left font-normal text-muted">
                        {h.days}
                      </th>
                      <td className={`py-1.5 text-right ${h.pending ? 'text-muted' : 'font-medium text-navy-900'}`}>
                        {h.time}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="grid gap-3 p-6 sm:p-8">
              <a href={clinic.phoneHref} className="flex items-center gap-3 text-[1.0625rem] font-medium text-navy-900 hover:text-teal-700">
                <Phone size={17} aria-hidden="true" className="text-teal-700" />
                {clinic.phoneDisplay}
              </a>
              <a
                href={clinic.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-[1.0625rem] font-medium text-navy-900 hover:text-teal-700"
              >
                <WhatsAppIcon size={17} className="text-teal-700" />
                WhatsApp the clinic
                <span className="sr-only">(opens in a new tab)</span>
              </a>
              <a href={`mailto:${clinic.email}`} className="flex items-center gap-3 break-all text-[1.0625rem] text-navy-900 hover:text-teal-700">
                <Mail size={17} aria-hidden="true" className="shrink-0 text-teal-700" />
                {clinic.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
