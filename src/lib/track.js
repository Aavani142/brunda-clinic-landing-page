// Ad conversion tracking. Every tag is optional — set IDs in .env (see .env.example).
const env = import.meta.env
const GA4_ID = env.VITE_GA4_ID // G-XXXXXXX
const GADS_ID = env.VITE_GADS_ID // AW-XXXXXXXXX
const GADS_LABELS = {
  lead: env.VITE_GADS_LEAD_LABEL, // form → "Open WhatsApp"
  call: env.VITE_GADS_CALL_LABEL, // tel: click
  whatsapp: env.VITE_GADS_WHATSAPP_LABEL, // direct WhatsApp click
}
const META_PIXEL_ID = env.VITE_META_PIXEL_ID
const GTM_ID = env.VITE_GTM_ID // GTM-XXXXXXX

function loadScript(src) {
  const s = document.createElement('script')
  s.async = true
  s.src = src
  document.head.appendChild(s)
}

export function initTracking() {
  window.dataLayer = window.dataLayer || []

  if (GTM_ID) {
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' })
    loadScript(`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`)
  }

  if (GA4_ID || GADS_ID) {
    window.gtag = function gtag() {
      window.dataLayer.push(arguments)
    }
    window.gtag('js', new Date())
    if (GA4_ID) window.gtag('config', GA4_ID)
    if (GADS_ID) window.gtag('config', GADS_ID)
    loadScript(`https://www.googletagmanager.com/gtag/js?id=${GA4_ID || GADS_ID}`)
  }

  if (META_PIXEL_ID) {
    /* eslint-disable */
    !(function (f, b, e, v, n, t, s) {
      if (f.fbq) return
      n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments)
      }
      if (!f._fbq) f._fbq = n
      n.push = n
      n.loaded = !0
      n.version = '2.0'
      n.queue = []
      t = b.createElement(e)
      t.async = !0
      t.src = v
      s = b.getElementsByTagName(e)[0]
      s.parentNode.insertBefore(t, s)
    })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js')
    /* eslint-enable */
    window.fbq('init', META_PIXEL_ID)
    window.fbq('track', 'PageView')
  }

  // Catch every call / WhatsApp link on the page without wiring each button.
  document.addEventListener(
    'click',
    (e) => {
      const a = e.target.closest?.('a[href]')
      if (!a || a.dataset.track === 'off') return
      const href = a.getAttribute('href')
      if (href.startsWith('tel:')) track('call')
      else if (/wa\.me|wa\.link|whatsapp\.com/.test(href)) track('whatsapp')
    },
    { capture: true },
  )
}

const META_EVENTS = { lead: 'Lead', call: 'Contact', whatsapp: 'Contact', book_open: 'InitiateCheckout' }

/** type: 'lead' | 'call' | 'whatsapp' | 'book_open' */
export function track(type, params = {}) {
  try {
    window.dataLayer?.push({ event: `brunda_${type}`, ...params })
    if (window.gtag) {
      window.gtag('event', type === 'lead' ? 'generate_lead' : type, params)
      const label = GADS_LABELS[type]
      if (GADS_ID && label) window.gtag('event', 'conversion', { send_to: `${GADS_ID}/${label}` })
    }
    if (window.fbq && META_EVENTS[type]) {
      window.fbq('track', META_EVENTS[type], { content_category: params.speciality || type })
    }
  } catch {
    // Tracking must never break the page.
  }
}
