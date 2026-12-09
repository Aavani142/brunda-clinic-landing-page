// Photographs from brundasclinic.com, resized to WebP with metadata (incl. GPS) stripped.
import reception800 from '../assets/images/reception-800.webp'
import reception1600 from '../assets/images/reception-1600.webp'
import lounge800 from '../assets/images/waiting-lounge-800.webp'
import lounge1400 from '../assets/images/waiting-lounge-1400.webp'
import consult700 from '../assets/images/consultation-room-700.webp'
import consult1200 from '../assets/images/consultation-room-1200.webp'
import anatomy600 from '../assets/images/anatomy-models-600.webp'
import anatomy1000 from '../assets/images/anatomy-models-1000.webp'
import entrance800 from '../assets/images/clinic-entrance-800.webp'
import entrance1400 from '../assets/images/clinic-entrance-1400.webp'
import nagaraj480 from '../assets/images/dr-nagaraj-480.webp'
import nagaraj800 from '../assets/images/dr-nagaraj-800.webp'
import logo from '../assets/images/brunda-logo.webp'

const set = (small, sw, large, lw, w, h) => ({
  src: small,
  srcSet: `${small} ${sw}w, ${large} ${lw}w`,
  width: w,
  height: h,
})

export const images = {
  logo,
  reception: set(reception800, 800, reception1600, 1600, 1600, 1067),
  lounge: set(lounge800, 800, lounge1400, 1400, 1400, 933),
  consultation: set(consult700, 700, consult1200, 1200, 1200, 800),
  anatomy: set(anatomy600, 600, anatomy1000, 1000, 1000, 750),
  entrance: set(entrance800, 800, entrance1400, 1400, 1400, 933),
  nagaraj: set(nagaraj480, 480, nagaraj800, 800, 800, 1000),
}
