import { clinic } from '../data/clinic'

export const SPECIALITY_OPTIONS = ['ENT', 'Orthopaedics']

export const LIMITS = { name: 80, email: 120, treatment: 120, message: 500 }

/** Strip formatting and return the 10-digit Indian mobile number, or null. */
export function normaliseIndianMobile(raw = '') {
  const compact = String(raw).replace(/[\s\-().]/g, '')
  const match = compact.match(/^(?:\+91|0091|91|0)?([6-9]\d{9})$/)
  return match ? match[1] : null
}

export const formatIndianMobile = (ten) => `+91 ${ten.slice(0, 5)} ${ten.slice(5)}`

/** Today's date as YYYY-MM-DD in the user's local timezone. */
export function todayISO() {
  const d = new Date()
  const pad = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

export function formatPreferredDate(iso) {
  if (!iso) return ''
  const [y, m, d] = iso.split('-').map(Number)
  const date = new Date(y, m - 1, d)
  if (Number.isNaN(date.getTime())) return iso
  return date.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

const NAME_RE = /^[\p{L}][\p{L}\p{M}\s.'-]*$/u
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/** Validate a single field. Returns an error string, or '' when valid. */
export function validateField(field, values) {
  const v = typeof values[field] === 'string' ? values[field].trim() : values[field]

  switch (field) {
    case 'name':
      if (!v) return 'Please enter the patient’s name.'
      if (v.length < 2) return 'Name looks too short.'
      if (v.length > LIMITS.name) return `Please keep the name under ${LIMITS.name} characters.`
      if (!NAME_RE.test(v)) return 'Please use letters only (spaces, dots and hyphens are fine).'
      return ''
    case 'phone':
      if (!v) return 'Please enter a phone number so the clinic can reach you.'
      if (!normaliseIndianMobile(v))
        return 'Enter a valid 10-digit Indian mobile number, e.g. 98765 43210.'
      return ''
    case 'email':
      if (!v) return ''
      if (v.length > LIMITS.email || !EMAIL_RE.test(v)) return 'Please enter a valid email address, or leave it blank.'
      return ''
    case 'speciality':
      if (!SPECIALITY_OPTIONS.includes(v)) return 'Please choose ENT or Orthopaedics.'
      return ''
    case 'treatment':
      if (v && v.length > LIMITS.treatment) return `Please keep this under ${LIMITS.treatment} characters.`
      return ''
    case 'date':
      if (!v) return ''
      if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) return 'Please choose a valid date.'
      if (v < todayISO()) return 'Please choose today or a future date.'
      return ''
    case 'message':
      if (v && v.length > LIMITS.message) return `Please keep your message under ${LIMITS.message} characters.`
      return ''
    default:
      return ''
  }
}

export const FIELD_ORDER = ['name', 'phone', 'email', 'message']

export function validateAll(values) {
  const errors = {}
  for (const f of FIELD_ORDER) {
    const e = validateField(f, values)
    if (e) errors[f] = e
  }
  return errors
}

/** Build the plain-text WhatsApp enquiry. Optional fields are omitted when empty. */
export function buildWhatsAppMessage(values) {
  const clean = (s) => String(s ?? '').replace(/\s+/g, ' ').trim()
  const phone = normaliseIndianMobile(values.phone)
  const lines = [
    `Hello ${clinic.shortName} Clinic,`,
    '',
    'I would like to enquire about an appointment.',
    '',
    `Patient Name: ${clean(values.name)}`,
    `Phone Number: ${phone ? formatIndianMobile(phone) : clean(values.phone)}`,
  ]
  if (clean(values.email)) lines.push(`Email: ${clean(values.email)}`)
  // Keep the patient's own line breaks in the free-text message.
  const msg = String(values.message ?? '').trim()
  if (msg) lines.push(`Message: ${msg}`)
  lines.push('', 'Please contact me regarding appointment availability.', '', 'Thank you.')
  return lines.join('\n')
}

/**
 * wa.me supports a pre-filled `text` parameter; the wa.link short link does not.
 * The number is the one used by the clinic's own wa.me links on brundasclinic.com.
 */
export function buildWhatsAppUrl(message) {
  if (!/^\d{10,15}$/.test(clinic.whatsappNumber)) throw new Error('Clinic WhatsApp number is not configured.')
  return `https://wa.me/${clinic.whatsappNumber}?text=${encodeURIComponent(message)}`
}
