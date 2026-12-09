import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Clock, Menu, Phone, X } from 'lucide-react'
import { clinic, navLinks } from '../data/clinic'
import { images } from '../data/images'
import useScrolled from '../hooks/useScrolled'
import useBodyScrollLock from '../hooks/useBodyScrollLock'
import AppointmentButton from './appointment/AppointmentButton'

export default function Navbar({ menuOpen, setMenuOpen }) {
  const scrolled = useScrolled(24)
  const [active, setActive] = useState('')
  const menuButtonRef = useRef(null)
  useBodyScrollLock(menuOpen)

  // Highlight the section currently in view.
  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1))
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id))
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  // Close mobile menu on Escape / when resizing to desktop.
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    const mq = window.matchMedia('(min-width: 1024px)')
    const onMq = () => mq.matches && setMenuOpen(false)
    document.addEventListener('keydown', onKey)
    mq.addEventListener('change', onMq)
    return () => {
      document.removeEventListener('keydown', onKey)
      mq.removeEventListener('change', onMq)
    }
  }, [menuOpen, setMenuOpen])

  return (
    <header className="sticky top-0 z-50">
      {/* Utility strip */}
      <div className="hidden bg-navy-900 text-[0.8125rem] text-white/80 md:block">
        <div className="wrap flex h-9 items-center justify-between">
          <p className="flex items-center gap-2">
            <Clock size={13} aria-hidden="true" className="text-teal-300" />
            Consultations Mon – Sat, 6:00 PM – 9:00 PM
            <span className="text-white/35" aria-hidden="true">
              ·
            </span>
            Vijayanagar, Bengaluru
          </p>
          <a href={clinic.phoneHref} className="flex items-center gap-2 transition-colors hover:text-white">
            <Phone size={13} aria-hidden="true" className="text-teal-300" />
            {clinic.phoneDisplay}
          </a>
        </div>
      </div>

      <div
        className={`border-b bg-white/95 backdrop-blur-md transition-[border-color,box-shadow] duration-300 supports-[backdrop-filter]:bg-white/85 ${
          scrolled || menuOpen ? 'border-line-soft shadow-[0_6px_24px_-18px_rgba(8,21,42,0.35)]' : 'border-transparent'
        }`}
      >
        <nav aria-label="Primary" className="wrap flex h-[4.5rem] items-center justify-between gap-6 lg:h-20">
          <a href="#top" className="shrink-0" aria-label="Brunda Advanced Orthopaedics & ENT Centre — back to top">
            <img src={images.logo} alt="" width="376" height="160" className="h-11 w-auto lg:h-[3.25rem]" />
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((l) => {
              const isActive = active === l.href.slice(1)
              return (
                <li key={l.href}>
                  <a
                    href={l.href}
                    aria-current={isActive ? 'true' : undefined}
                    className={`relative px-3 py-2 text-[0.9375rem] transition-colors after:absolute after:inset-x-3 after:-bottom-0.5 after:h-px after:origin-left after:bg-teal-600 after:transition-transform after:duration-300 ${
                      isActive
                        ? 'text-navy-900 after:scale-x-100'
                        : 'text-navy-900/70 after:scale-x-0 hover:text-navy-900'
                    }`}
                  >
                    {l.label}
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={clinic.phoneHref}
              className="hidden items-center gap-2 px-3 text-[0.9375rem] font-medium text-navy-900 xl:flex"
            >
              <Phone size={16} aria-hidden="true" className="text-teal-700" />
              {clinic.phoneDisplay}
            </a>
            <AppointmentButton className="hidden sm:inline-flex" />
            <button
              ref={menuButtonRef}
              type="button"
              className="-mr-2 grid size-11 place-items-center rounded-full text-navy-900 lg:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={24} strokeWidth={1.6} /> : <Menu size={24} strokeWidth={1.6} />}
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-x-0 bottom-0 top-[4.5rem] overflow-y-auto bg-white md:top-[calc(4.5rem+2.25rem)] lg:hidden"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
          >
            <div className="wrap flex min-h-full flex-col pb-10 pt-4">
              <ul className="divide-y divide-line-soft border-b border-line-soft">
                {navLinks.map((l, i) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-baseline gap-4 py-4 font-serif text-[1.65rem] text-navy-900"
                    >
                      <span className="font-sans text-xs tabular-nums text-teal-700">0{i + 1}</span>
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-8 grid gap-3">
                <AppointmentButton size="lg" className="w-full" onClick={() => setMenuOpen(false)} />
                <a
                  href={clinic.phoneHref}
                  className="flex h-13 items-center justify-center gap-2 rounded-[3px] border border-navy-900/25 font-medium text-navy-900"
                >
                  <Phone size={17} aria-hidden="true" /> Call {clinic.phoneDisplay}
                </a>
              </div>
              <p className="mt-8 text-sm text-muted">
                Mon – Sat, 6:00 PM – 9:00 PM · Vijayanagar, Bengaluru
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
