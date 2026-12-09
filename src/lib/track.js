// Browser events are sent to the GTM data layer; configure vendor tags in GTM.
const env = import.meta.env
const META_PIXEL_ID = env.VITE_META_PIXEL_ID

export function initTracking() {
  window.dataLayer = window.dataLayer || []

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
      if (href.startsWith('tel:')) {
        window.dataLayer = window.dataLayer || []
        window.dataLayer.push({ event: 'brunda_phone_click' })
        track('call')
      } else if (/wa\.me|wa\.link|whatsapp\.com/.test(href)) track('whatsapp')
    },
    { capture: true },
  )
}

const META_EVENTS = { lead: 'Lead', call: 'Contact', whatsapp: 'Contact', book_open: 'InitiateCheckout' }

/** type: 'lead' | 'call' | 'whatsapp' | 'book_open' */
export function track(type, params = {}) {
  try {
    window.dataLayer?.push({ event: `brunda_${type}`, ...params })
    if (window.fbq && META_EVENTS[type]) {
      window.fbq('track', META_EVENTS[type], { content_category: params.speciality || type })
    }
  } catch {
    // Tracking must never break the page.
  }
}
