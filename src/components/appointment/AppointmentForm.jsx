import { useEffect, useId, useRef, useState } from 'react'
import { AlertCircle, ArrowLeft, Check, Copy, Phone } from 'lucide-react'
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
  'block w-full rounded-lg border bg-white px-3.5 py-3 text-[0.9375rem] text-ink placeholder:text-muted/60 transition-colors focus:outline-none focus:ring-2 focus:ring-teal-600/25'
const inputState = (error) =>
  error ? 'border-red-700/70 focus:border-red-700' : 'border-line hover:border-navy-900/30 focus:border-teal-600'

function Field({ id, label, required, optional, error, hint, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 flex items-baseline justify-between text-sm font-medium text-navy-900">
        <span>
          {label}
          {required && (
            <span className="ml-0.5 text-ink/40" aria-hidden="true">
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
  const submitInProgressRef = useRef(false)
  const whatsappOpenEventSentRef = useRef(false)

  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  // form → opened  (or error)
  const [stage, setStage] = useState('form')
  const [result, setResult] = useState({ url: '', message: '' })
  const [copied, setCopied] = useState('idle')
  const statusHeadingRef = useRef(null)

  // Move focus to the status heading whenever the post-submit stage changes.
  useEffect(() => {
    if (stage === 'ready' || stage === 'opened' || stage === 'blocked' || stage === 'error') statusHeadingRef.current?.focus()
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

  const openWhatsAppTab = (url) => {
    const whatsappTab = window.open('', '_blank')
    if (!whatsappTab) return false

    whatsappTab.opener = null
    whatsappTab.location.replace(url)
    if (!whatsappOpenEventSentRef.current) {
      window.dataLayer = window.dataLayer || []
      window.dataLayer.push({ event: 'brunda_appointment_whatsapp_open' })
      whatsappOpenEventSentRef.current = true
    }
    return true
  }

  const describedBy = (field, hasHint) =>
    errors[field] ? `${id(field)}-error` : hasHint ? `${id(field)}-hint` : undefined

  const handleSubmit = (e) => {
    e.preventDefault()
    if (submitInProgressRef.current) return

    const found = validateAll(values)
    setErrors(found)
    setTouched(Object.fromEntries(FIELD_ORDER.map((f) => [f, true])))
    const firstInvalid = FIELD_ORDER.find((f) => found[f])
    if (firstInvalid) {
      const el = formRef.current?.querySelector(`[name="${firstInvalid}"]`)
      el?.focus()
      return
    }

    submitInProgressRef.current = true
    // Submit opens WhatsApp straight away (must run inside the click, or browsers block the new tab).
    try {
      const message = buildWhatsAppMessage(values)
      const url = buildWhatsAppUrl(message)
      setResult({ message, url })
      track('lead')
      if (!openWhatsAppTab(url)) {
        submitInProgressRef.current = false
        setStage('blocked')
        return
      }
      setStage('opened')
    } catch (err) {
      submitInProgressRef.current = false
      console.error(err)
      setStage('error')
    }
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
  if (stage === 'ready' || stage === 'opened' || stage === 'blocked') {
    const opened = stage === 'opened'
    const blocked = stage === 'blocked'
    return (
      <div className="px-5 pb-6 pt-6 sm:px-8 sm:pb-8" aria-live="polite">
        <div className="flex items-start gap-3">
          <span
            className={`mt-0.5 grid size-8 shrink-0 place-items-center rounded-full ${
              opened ? 'bg-brand text-white' : 'bg-paper text-ink'
            }`}
            aria-hidden="true"
          >
            {opened ? <Check size={16} strokeWidth={2.25} /> : <WhatsAppIcon size={16} />}
          </span>
          <div>
            <h3 className="font-sans text-lg font-semibold tracking-normal text-navy-900" tabIndex={-1} ref={statusHeadingRef}>
              {opened ? 'Now press Send in WhatsApp' : blocked ? 'WhatsApp was blocked' : 'Your enquiry is ready to send'}
            </h3>
            <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-muted">
              {opened ? (
                <>
                  WhatsApp should have opened with your details filled in. <strong className="font-semibold text-navy-900">Your enquiry
                  reaches the clinic only after you press Send.</strong> The clinic will reply to confirm an available time —
                  your appointment is not booked until then.
                </>
              ) : blocked ? (
                <>
                  Your browser blocked the new tab. Allow pop-ups for this site and try again below. Your details are still here;
                  no WhatsApp message has been sent.
                </>
              ) : (
                <>
                  We’ll open WhatsApp with the message below already written. <strong className="font-semibold text-navy-900">You
                  will need to press Send in WhatsApp</strong> to submit it. This is an enquiry. The clinic will confirm your
                  appointment time in reply.
                </>
              )}
            </p>
          </div>
        </div>

        <figure className="mt-5">
          <figcaption className="eyebrow mb-2 text-muted">Message preview</figcaption>
          <pre className="max-h-56 overflow-auto whitespace-pre-wrap break-words rounded-lg border border-line-soft bg-paper px-4 py-3.5 font-sans text-[0.8125rem] leading-relaxed text-navy-900">
            {result.message}
          </pre>
        </figure>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <a
            href={result.url}
            target="_blank"
            rel="noopener noreferrer"
            data-track="off"
            onClick={(e) => {
              e.preventDefault()
              try {
                setStage(openWhatsAppTab(result.url) ? 'opened' : 'blocked')
              } catch (err) {
                console.error(err)
                setStage('error')
              }
            }}
            className={buttonClass({ variant: 'teal', size: 'lg', className: 'w-full sm:w-auto' })}
          >
            <WhatsAppIcon size={18} />
            {opened ? 'Open WhatsApp again' : blocked ? 'Try WhatsApp again' : 'Open WhatsApp'}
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
            Couldn’t copy automatically. Please select the message above and copy it manually.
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
          Please try again, or contact the clinic directly. We’re happy to help.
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
  const errorCount = Object.values(errors).filter(Boolean).length

  return (
    <form ref={formRef} noValidate onSubmit={handleSubmit} className="px-5 pb-6 pt-5 sm:px-8 sm:pb-8">
      {errorCount > 1 && (
        <p className="mb-5 rounded-lg border border-red-800/20 bg-red-50 px-3.5 py-2.5 text-sm text-red-900" role="status">
          Please check the {errorCount} highlighted fields.
        </p>
      )}

      <fieldset className="grid gap-5 sm:grid-cols-2">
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

      <div className="mt-7 border-t border-line-soft pt-5">
        <button type="submit" className={buttonClass({ variant: 'primary', size: 'lg', className: 'w-full' })}>
          Submit
        </button>
      </div>
    </form>
  )
}
