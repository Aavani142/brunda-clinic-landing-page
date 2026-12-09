// Photographs from brundasclinic.com, resized to WebP with metadata (incl. GPS) stripped.
import doctors960 from '../assets/images/doctors-together-960.webp'
import doctors1800 from '../assets/images/doctors-together-1800.webp'
import reception800 from '../assets/images/reception-800.webp'
import reception1600 from '../assets/images/reception-1600.webp'
import lounge800 from '../assets/images/waiting-lounge-800.webp'
import lounge1400 from '../assets/images/waiting-lounge-1400.webp'
import consult700 from '../assets/images/consultation-room-700.webp'
import consult1200 from '../assets/images/consultation-room-1200.webp'
import endoRoom700 from '../assets/images/endoscopy-room-700.webp'
import endoRoom1200 from '../assets/images/endoscopy-room-1200.webp'
import anatomy600 from '../assets/images/anatomy-models-600.webp'
import anatomy1000 from '../assets/images/anatomy-models-1000.webp'
import entrance800 from '../assets/images/clinic-entrance-800.webp'
import entrance1400 from '../assets/images/clinic-entrance-1400.webp'
import endoUnit600 from '../assets/images/ent-endoscopy-unit-600.webp'
import endoUnit900 from '../assets/images/ent-endoscopy-unit-900.webp'
import meghana480 from '../assets/images/dr-meghana-480.webp'
import meghana800 from '../assets/images/dr-meghana-800.webp'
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
  doctorsTogether: set(doctors960, 960, doctors1800, 1800, 1800, 1200),
  reception: set(reception800, 800, reception1600, 1600, 1600, 1067),
  lounge: set(lounge800, 800, lounge1400, 1400, 1400, 933),
  consultation: set(consult700, 700, consult1200, 1200, 1200, 800),
  endoscopyRoom: set(endoRoom700, 700, endoRoom1200, 1200, 1200, 900),
  anatomy: set(anatomy600, 600, anatomy1000, 1000, 1000, 750),
  entrance: set(entrance800, 800, entrance1400, 1400, 1400, 933),
  endoscopyUnit: set(endoUnit600, 600, endoUnit900, 900, 900, 1200),
  meghana: set(meghana480, 480, meghana800, 800, 800, 1000),
  nagaraj: set(nagaraj480, 480, nagaraj800, 800, 800, 1000),
}
