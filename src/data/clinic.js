/**
 * Clinic facts — single source of truth.
 * Source: https://www.brundasclinic.com/ (home, about-us, our-doctors, contact-us).
 *
 * ⚠ NEEDS CLIENT CONFIRMATION (see README):
 *  - PIN code: the existing site shows both 560040 (street address block) and
 *    560072 (“Get in touch” block). 560040 is used here because it belongs to
 *    the full street address.
 *  - Sunday hours: site-wide block says 11:00 AM – 2:00 PM, Dr. Meghana’s
 *    profile says “Sunday | Closed”. Until confirmed we ask patients to call.
 */

export const clinic = {
  name: 'Brunda Advanced Orthopaedics & ENT Centre',
  shortName: 'Brunda',

  phoneDisplay: '+91 96323 71211',
  phoneHref: 'tel:+919632371211',
  email: 'brundasclinic@gmail.com',

  // Opens chat with a starter message so ad visitors don't face an empty box.
  whatsappLink:
    'https://wa.me/919632371211?text=' +
    encodeURIComponent('Hello Brunda Clinic, I would like to book an orthopaedic appointment.'),
  // Number behind the clinic's own wa.me links — used for pre-filled enquiries.
  whatsappNumber: '919632371211',

  website: 'https://www.brundasclinic.com/',

  address: {
    street: '4, 17th Cross Road, MC Layout',
    area: 'Govindaraja Nagar Ward, Vijayanagar',
    city: 'Bengaluru',
    state: 'Karnataka',
    pin: '560040', // ⚠ confirm (560040 vs 560072)
  },

  mapsLink: 'https://maps.app.goo.gl/MFjAErUPbs9YsLY96',
  mapEmbed:
    'https://www.google.com/maps?q=' +
    encodeURIComponent(
      'Brunda Advanced Orthopaedics & ENT Centre, 17th Cross Rd, MC Layout, Vijayanagar, Bengaluru',
    ) +
    '&output=embed',

  hours: [
    { days: 'Monday – Saturday', short: 'Mon – Sat', time: '6:00 PM – 9:00 PM' },
    // ⚠ Sunday timing is inconsistent on the existing website — confirm with clinic.
    { days: 'Sunday', short: 'Sun', time: 'Please call to confirm', pending: true },
  ],

  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/brundas_clinic/', icon: 'instagram' },
    { label: 'Facebook', href: 'https://www.facebook.com/people/Brundas-Clinic/61593364482305/', icon: 'facebook' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/brunda-advanced-orthopaedics-ent-centre/', icon: 'linkedin' },
    { label: 'YouTube', href: 'https://www.youtube.com/channel/UCDq6PD0fRUgP1s-YyEVwqPw', icon: 'youtube' },
  ],

  // Listed under “Affiliated Hospitals” on brundasclinic.com.
  affiliatedHospitals: [
    'Sakra World Hospital',
    'Sakra IKOC Hospital',
    'Sparsh Hospital',
    'GM Hospital',
    'Rangadore Memorial Hospital',
    'Manipal Hospitals',
  ],
}

export const fullAddress = (a = clinic.address) =>
  `${a.street}, ${a.area}, ${a.city}, ${a.state} ${a.pin}`

export const navLinks = [
  { href: '#about', label: 'Conditions' },
  { href: '#doctors', label: 'Doctor' },
  { href: '#treatments', label: 'Treatments' },
  { href: '#clinic', label: 'The Clinic' },
  { href: '#faq', label: 'FAQ' },
  { href: '#visit', label: 'Visit' },
]
