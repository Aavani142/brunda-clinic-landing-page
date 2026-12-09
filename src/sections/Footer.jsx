import { clinic, navLinks } from '../data/clinic'
import { socialIcons } from '../components/socialIcons'

const YEAR = new Date().getFullYear()

export default function Footer() {
  const a = clinic.address
  return (
    <footer className="mt-2 bg-navy-950 pb-28 pt-16 text-white/70 sm:mt-3 lg:pt-20">
      <div className="wrap">
        <div className="grid gap-12 border-b border-white/10 pb-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-serif text-[2rem] leading-none text-white">Brunda</p>
            <p className="text-sm font-medium mt-2 text-teal-300">Advanced Orthopaedics &amp; ENT Centre</p>
            <p className="mt-6 max-w-sm text-[0.9375rem] leading-relaxed">
              Specialist orthopaedic care in Vijayanagar, Bengaluru. Knee, hip, shoulder and spine, sports injuries
              and fractures, with Dr. Nagaraj M.
            </p>
            <ul className="mt-6 flex gap-2" aria-label="Social media">
              {clinic.socials.map((s) => {
                const Icon = socialIcons[s.icon]
                return (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${s.label} (opens in a new tab)`}
                      className="grid size-10 place-items-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-white/50 hover:text-white"
                    >
                      <Icon size={17} />
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>

          <nav aria-label="Footer" className="md:col-span-2">
            <h2 className="text-sm font-medium font-sans text-white/45">Explore</h2>
            <ul className="mt-4 space-y-2.5 text-[0.9375rem]">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="transition-colors hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-5 md:grid md:grid-cols-2 md:gap-8">
            <div>
              <h2 className="text-sm font-medium font-sans text-white/45">Contact</h2>
              <address className="mt-4 space-y-2.5 text-[0.9375rem] not-italic leading-relaxed">
                <p>
                  {a.street}, {a.area}, {a.city}, {a.state} {a.pin}
                </p>
                <p>
                  <a href={clinic.phoneHref} className="text-white hover:text-teal-300">
                    {clinic.phoneDisplay}
                  </a>
                </p>
                <p>
                  <a href={`mailto:${clinic.email}`} className="break-all hover:text-white">
                    {clinic.email}
                  </a>
                </p>
              </address>
            </div>
            <div className="mt-10 md:mt-0">
              <h2 className="text-sm font-medium font-sans text-white/45">Hours</h2>
              <ul className="mt-4 space-y-2.5 text-[0.9375rem]">
                {clinic.hours.map((h) => (
                  <li key={h.days}>
                    <span className="block text-white/45">{h.days}</span>
                    <span className={h.pending ? '' : 'text-white'}>{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-8 text-xs leading-relaxed text-white/45 md:flex-row md:justify-between">
          <p>© {YEAR} {clinic.name}. All rights reserved.</p>
          <p className="max-w-xl md:text-right">
            Information on this website is for general guidance and is not a substitute for a medical consultation.
          </p>
        </div>
      </div>
    </footer>
  )
}
