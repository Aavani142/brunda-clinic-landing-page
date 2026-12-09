import { useEffect, useId, useRef, useState } from 'react'
import { AlertCircle, ArrowLeft, Check, Copy, LoaderCircle, Phone } from 'lucide-react'
import { WhatsAppIcon } from '../BrandIcons'
import { buttonClass } from '../../lib/buttonClass'
import { clinic } from '../../data/clinic'
import {
  FIELD_ORDER,
  LIMITS,
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  validateAll,
  validateField,
} from '../../lib/appointment'
import { track } from '../../lib/track'

const EMPTY = { name: '', phone: '', email: '', message: '' }

const inputBase =
  'block w-full rounded-[3px] border bg-white px-3.5 py-3 text-[0.9375rem] text-ink placeholder:text-muted/60 transition-colors focus:outline-none focus:ring-2 focus:ring-teal-600/25'
const inputState = (error) =>
  error ? 'border-red-700/70 focus:border-red-700' : 'border-line hover:border-navy-900/30 focus:border-teal-600'

function Field({ id, label, required, optional, error, hint, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 flex items-baseline justify-between text-sm font-medium text-navy-900">
        <span>
          {label}
          {required && (
            <span className="ml-0.5 text-teal-700" aria-hidden="true">
              *
            </span>
          )}
        </span>
        {optional && <span className="text-xs font-normal text-muted">Optional</span>}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 flex items-start gap-1.5 text-[0.8125rem] text-red-800" role="alert">
          <AlertCircle size={14} className="mt-[3px] shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  )
}

export default function AppointmentForm({ onClose }) {
  const uid = useId()
  const id = (f) => `${uid}-${f}`
  const formRef = useRef(null)

  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  // form → processing → ready → opened  (or error)
  const [stage, setStage] = useState('form')
  const [result, setResult] = useState({ url: '', message: '' })
  const [copied, setCopied] = useState('idle')
  const statusHeadingRef = useRef(null)

  // Move focus to the status heading whenever the post-submit stage changes.
  useEffect(() => {
    if (stage === 'ready' || stage === 'opened' || stage === 'error') statusHeadingRef.current?.focus()
  }, [stage])

  const update = (field, value) => {
    const next = { ...values, [field]: value }
    setValues(next)
    if (touched[field] || errors[field]) {
      setErrors((e) => ({ ...e, [field]: validateField(field, next) }))
    }
  }

  const blur = (field) => {
    setTouched((t) => ({ ...t, [field]: true }))
    setErrors((e) => ({ ...e, [field]: validateField(field, values) }))
  }

  const describedBy = (field, hasHint) =>
    errors[field] ? `${id(field)}-error` : hasHint ? `${id(field)}-hint` : undefined

  const handleSubmit = (e) => {
    e.preventDefault()
    const found = validateAll(values)
    setErrors(found)
    setTouched(Object.fromEntries(FIELD_ORDER.map((f) => [f, true])))
    const firstInvalid = FIELD_ORDER.find((f) => found[f])
    if (firstInvalid) {
      const el = formRef.current?.querySelector(`[name="${firstInvalid}"]`)
      el?.focus()
      return
    }
    setStage('processing')
    // Brief processing state so the transition is perceptible and double-submits are avoided.
    window.setTimeout(() => {
      try {
        const message = buildWhatsAppMessage(values)
        const url = buildWhatsAppUrl(message)
        setResult({ message, url })
        setStage('ready')
      } catch (err) {
        console.error(err)
        setStage('error')
      }
    }, 450)
  }

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(result.message)
      setCopied('done')
    } catch {
      setCopied('failed')
    }
  }

  // ---------- Post-submit states ----------
  if (stage === 'ready' || stage === 'opened') {
    const opened = stage === 'opened'
    return (
      <div className="px-5 pb-6 pt-6 sm:px-8 sm:pb-8" aria-live="polite">
        <div className="flex items-start gap-3">
          <span
            className={`mt-0.5 grid size-8 shrink-0 place-items-center rounded-full ${
              opened ? 'bg-teal-700 text-white' : 'bg-teal-100 text-teal-800'
            }`}
            aria-hidden="true"
          >
            {opened ? <Check size={16} strokeWidth={2.25} /> : <WhatsAppIcon size={16} />}
          </span>
          <div>
            <h3 className="font-sans text-lg font-semibold tracking-normal text-navy-900" tabIndex={-1} ref={statusHeadingRef}>
              {opened ? 'Now press Send in WhatsApp' : 'Your enquiry is ready to send'}
            </h3>
            <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-muted">
              {opened ? (
                <>
                  WhatsApp should have opened with your details filled in. <strong className="font-semibold text-navy-900">Your enquiry
                  reaches the clinic only after you press Send.</strong> The clinic will reply to confirm an available time —
                  your appointment is not booked until then.
                </>
              ) : (
                <>
                  We’ll open WhatsApp with the message below already written. <strong className="font-semibold text-navy-900">You
                  will need to press Send in WhatsApp</strong> to submit it. This is an enquiry — the clinic will confirm your
                  appointment time in reply.
                </>
              )}
            </p>
          </div>
        </div>

        <figure className="mt-5">
          <figcaption className="eyebrow mb-2 text-muted">Message preview</figcaption>
          <pre className="max-h-56 overflow-auto whitespace-pre-wrap break-words rounded-[3px] border border-line-soft bg-paper px-4 py-3.5 font-sans text-[0.8125rem] leading-relaxed text-navy-900">
            {result.message}
          </pre>
        </figure>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <a
            href={result.url}
            target="_blank"
            rel="noopener noreferrer"
            data-track="off"
            onClick={() => {
              if (!opened) track('lead')
              setStage('opened')
            }}
            className={buttonClass({ variant: 'teal', size: 'lg', className: 'w-full sm:w-auto' })}
          >
            <WhatsAppIcon size={18} />
            {opened ? 'Open WhatsApp again' : 'Open WhatsApp'}
          </a>
          <button
            type="button"
            onClick={copyMessage}
            className={buttonClass({ variant: 'outline', size: 'lg', className: 'w-full sm:w-auto' })}
          >
            {copied === 'done' ? <Check size={16} /> : <Copy size={16} />}
            {copied === 'done' ? 'Copied' : 'Copy message'}
          </button>
          {opened ? (
            <button type="button" onClick={onClose} className="text-sm font-medium text-navy-900 underline-offset-4 hover:underline sm:ml-auto">
              Close
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setStage('form')}
              className="inline-flex items-center justify-center gap-1.5 text-sm font-medium text-navy-900 underline-offset-4 hover:underline sm:ml-auto"
            >
              <ArrowLeft size={15} /> Edit details
            </button>
          )}
        </div>
        {copied === 'failed' && (
          <p className="mt-3 text-[0.8125rem] text-red-800" role="alert">
            Couldn’t copy automatically — please select the message above and copy it manually.
          </p>
        )}
        <p className="mt-6 border-t border-line-soft pt-4 text-[0.8125rem] text-muted">
          WhatsApp didn’t open? Call the clinic on{' '}
          <a href={clinic.phoneHref} className="font-medium text-navy-900 underline underline-offset-2">
            {clinic.phoneDisplay}
          </a>
          .
        </p>
      </div>
    )
  }

  if (stage === 'error') {
    return (
      <div className="px-5 pb-8 pt-6 sm:px-8" role="alert">
        <h3 className="font-sans text-lg font-semibold tracking-normal text-navy-900" tabIndex={-1} ref={statusHeadingRef}>
          Something went wrong preparing your message
        </h3>
        <p className="mt-2 text-[0.9375rem] text-muted">
          Please try again, or contact the clinic directly — we’re happy to help.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button type="button" onClick={() => setStage('form')} className={buttonClass({ variant: 'primary', size: 'lg' })}>
            <ArrowLeft size={16} /> Try again
          </button>
          <a href={clinic.phoneHref} className={buttonClass({ variant: 'outline', size: 'lg' })}>
            <Phone size={16} /> {clinic.phoneDisplay}
          </a>
          <a href={clinic.whatsappLink} target="_blank" rel="noopener noreferrer" className={buttonClass({ variant: 'outline', size: 'lg' })}>
            <WhatsAppIcon size={16} /> WhatsApp
          </a>
        </div>
      </div>
    )
  }

  // ---------- Form ----------
  const busy = stage === 'processing'
  const errorCount = Object.values(errors).filter(Boolean).length

  return (
    <form ref={formRef} noValidate onSubmit={handleSubmit} className="px-5 pb-6 pt-5 sm:px-8 sm:pb-8" aria-busy={busy}>
      {errorCount > 1 && (
        <p className="mb-5 rounded-[3px] border border-red-800/20 bg-red-50 px-3.5 py-2.5 text-sm text-red-900" role="status">
          Please check the {errorCount} highlighted fields.
        </p>
      )}

      <fieldset disabled={busy} className="grid gap-5 sm:grid-cols-2">
        <legend className="sr-only">Patient details</legend>

        <Field id={id('name')} label="Patient name" required error={errors.name}>
          <input
            id={id('name')}
            name="name"
            type="text"
            autoComplete="name"
            maxLength={LIMITS.name}
            value={values.name}
            onChange={(e) => update('name', e.target.value)}
            onBlur={() => blur('name')}
            aria-required="true"
            aria-invalid={!!errors.name}
            aria-describedby={describedBy('name')}
            className={`${inputBase} ${inputState(errors.name)}`}
            data-autofocus
          />
        </Field>

        <Field id={id('phone')} label="Phone number" required error={errors.phone} hint="10-digit Indian mobile number">
          <div className="relative">
            <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-[0.9375rem] text-muted" aria-hidden="true">
              +91
            </span>
            <input
              id={id('phone')}
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel-national"
              maxLength={16}
              placeholder="98765 43210"
              value={values.phone}
              onChange={(e) => update('phone', e.target.value)}
              onBlur={() => blur('phone')}
              aria-required="true"
              aria-invalid={!!errors.phone}
              aria-describedby={describedBy('phone', true)}
              className={`${inputBase} ${inputState(errors.phone)} pl-12`}
            />
          </div>
        </Field>

        <div className="sm:col-span-2">
        <Field id={id('email')} label="Email address" optional error={errors.email}>
          <input
            id={id('email')}
            name="email"
            type="email"
            autoComplete="email"
            maxLength={LIMITS.email}
            value={values.email}
            onChange={(e) => update('email', e.target.value)}
            onBlur={() => blur('email')}
            aria-invalid={!!errors.email}
            aria-describedby={describedBy('email')}
            className={`${inputBase} ${inputState(errors.email)}`}
          />
        </Field>
        </div>

        <div className="sm:col-span-2">
          <Field id={id('message')} label="Message" optional error={errors.message}>
            <textarea
              id={id('message')}
              name="message"
              rows={3}
              maxLength={LIMITS.message}
              value={values.message}
              onChange={(e) => update('message', e.target.value)}
              onBlur={() => blur('message')}
              aria-invalid={!!errors.message}
              aria-describedby={describedBy('message')}
              className={`${inputBase} ${inputState(errors.message)} resize-y`}
              placeholder="Anything the doctor should know before your visit"
            />
          </Field>
        </div>
      </fieldset>

      <div className="mt-7 flex flex-col-reverse gap-4 border-t border-line-soft pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-[19rem] text-xs leading-relaxed text-muted">
          Opens WhatsApp with your details. Nothing is sent until you press Send there.
        </p>
        <button type="submit" disabled={busy} className={buttonClass({ variant: 'primary', size: 'lg', className: 'w-full sm:w-auto' })}>
          {busy ? (
            <>
              <LoaderCircle size={17} className="animate-spin" aria-hidden="true" /> Preparing…
            </>
          ) : (
            <>
              <WhatsAppIcon size={17} /> Continue to WhatsApp
            </>
          )}
        </button>
      </div>
      <p className="sr-only" aria-live="polite">
        {busy ? 'Preparing your WhatsApp message' : ''}
      </p>
    </form>
  )
}
