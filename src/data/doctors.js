import { images } from './images'

// Source: brundasclinic.com/our-doctors, /our-doctors/dr-meghana-janardhan, /our-doctors/dr-nagaraj-m
export const doctors = [
  {
    id: 'nagaraj',
    name: 'Dr. Nagaraj M',
    shortName: 'Dr. Nagaraj',
    speciality: 'Orthopaedics',
    role: 'Consultant Orthopaedic Surgeon',
    credentials: 'MBBS, MS (Orthopaedics) AIIMS · FIKS (UK) · FIJR (Australia)',
    experience: 'Joint replacement & sports injury specialist',
    image: images.nagaraj,
    alt: 'Portrait of Dr. Nagaraj M, consultant orthopaedic surgeon at Brunda Advanced Orthopaedics & ENT Centre',
    bio: [
      'Dr. Nagaraj M is a consultant orthopaedic surgeon whose practice centres on joint replacement, arthroscopy and sports injuries, alongside fracture care and spine conditions.',
      'He trained in orthopaedics at AIIMS, served as Registrar at the Central Institute of Orthopaedics, Safdarjung Hospital, and completed arthroplasty and arthroscopy fellowships in the United Kingdom, Australia and India.',
    ],
    training: [
      { label: 'MBBS', detail: 'Mysore Medical College & Research Institute, Mysuru' },
      { label: 'MS Orthopaedics', detail: 'AIIMS' },
      { label: 'Registrar', detail: 'Central Institute of Orthopaedics, Safdarjung Hospital, New Delhi' },
      { label: 'Fellowships', detail: 'Arthroplasty & arthroscopy — United Kingdom, Australia & India' },
    ],
    focus: [
      'Hip & knee replacement',
      'Arthroscopic shoulder & knee surgery',
      'Sports injuries & ligament reconstruction',
      'Complex trauma & fracture reconstruction',
      'Spine disorders',
    ],
  },
]
