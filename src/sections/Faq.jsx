import { useId, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { clinic } from '../data/clinic'
import { faqs } from '../data/faqs'
import Reveal from '../components/Reveal'

function Item({ q, a, open, onToggle }) {
  const id = useId()
  return (
    <li className="mb-3 rounded-2xl bg-white px-5 shadow-[0_1px_2px_rgba(15,37,71,0.04)] sm:px-6">
      <h3 className="font-sans text-base tracking-normal">
        <button
          type="button"
          id={`${id}-q`}
          aria-expanded={open}
          aria-controls={`${id}-a`}
          onClick={onToggle}
          className="group flex w-full items-start justify-between gap-6 py-5 text-left text-[1.0625rem] font-medium leading-snug text-navy-900 sm:text-lg"
        >
          {q}
          <span
            className={`mt-0.5 grid size-7 shrink-0 place-items-center rounded-full border transition-[transform,background-color,border-color] duration-300 ${
              open ? 'rotate-45 border-brand bg-brand text-white' : 'border-line text-navy-900 group-hover:border-navy-900/50'
            }`}
            aria-hidden="true"
          >
            <Plus size={15} strokeWidth={1.8} />
          </span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`${id}-a`}
            role="region"
            aria-labelledby={`${id}-q`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="max-w-2xl pb-6 pr-10 text-[1rem] leading-relaxed text-muted">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  )
}

export default function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" aria-labelledby="faq-title" className="px-2 pt-2 sm:px-3 sm:pt-3"><div className="rounded-[2rem] bg-paper py-16 sm:rounded-[2.5rem] sm:py-20 lg:py-24">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-4">
          <p className="eyebrow text-teal-700">FAQ</p>
          <h2 id="faq-title" className="mt-4 text-[2.2rem] leading-[1.1] text-navy-900 sm:text-5xl">
            Before your visit
          </h2>
          <p className="mt-6 max-w-sm text-[1.0625rem] leading-relaxed text-muted">
            Can’t find your answer? Call{' '}
            <a href={clinic.phoneHref} className="whitespace-nowrap font-medium text-navy-900 underline underline-offset-4">
              {clinic.phoneDisplay}
            </a>{' '}
            during clinic hours.
          </p>
        </Reveal>
        <Reveal delay={0.05} className="lg:col-span-8">
          <ul>
            {faqs.map((f, i) => (
              <Item key={f.q} {...f} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />
            ))}
          </ul>
        </Reveal>
      </div>
    </div></section>
  )
}
