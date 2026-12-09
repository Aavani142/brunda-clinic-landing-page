// Treatments as listed on brundasclinic.com/our-services/ent-services and
// /our-services/orthopaedic-services, grouped for easier scanning.
// Descriptions are concise, patient-friendly and make no outcome claims.

export const specialities = [
  {
    id: 'ent',
    value: 'ENT',
    name: 'ENT',
    longName: 'Ear, Nose & Throat',
    doctor: 'Dr. Meghana Janardhan',
    groups: [
      {
        title: 'Ear & balance',
        items: [
          {
            name: 'Micro Ear Surgery',
            desc: 'Microscope-guided ear surgery for chronic ear infections and some types of hearing loss.',
          },
          {
            name: 'Vertigo Treatment',
            desc: 'Evaluation and treatment of dizziness, imbalance and inner-ear disorders.',
          },
        ],
      },
      {
        title: 'Nose & sinus',
        items: [
          {
            name: 'Sinus & Allergy Treatment',
            desc: 'Diagnosis and care for sinusitis, nasal blockage and allergic conditions.',
          },
          {
            name: 'ENT Endoscopy',
            desc: 'Diagnostic nasal and throat endoscopy for a precise view of the problem.',
          },
        ],
      },
      {
        title: 'Throat, voice, head & neck',
        items: [
          {
            name: 'Head & Neck Disorders',
            desc: 'Assessment and care for neck lumps, thyroid, salivary gland and throat conditions.',
          },
          {
            name: 'Voice Disorders',
            desc: 'Diagnosis and treatment for hoarseness, voice strain and vocal cord conditions.',
          },
          {
            name: 'Adenotonsillectomy',
            desc: 'Removal of tonsils and adenoids for recurrent infections or breathing problems.',
          },
        ],
      },
      {
        title: 'Children & urgent care',
        items: [
          {
            name: 'Pediatric ENT Care',
            desc: 'ENT care for children, including infections, breathing and hearing problems.',
          },
          {
            name: 'Foreign Body ENT Management',
            desc: 'Careful removal of objects lodged in the ear, nose or throat.',
          },
        ],
      },
    ],
  },
  {
    id: 'ortho',
    value: 'Orthopaedics',
    name: 'Orthopaedics',
    longName: 'Bones, Joints & Spine',
    doctor: 'Dr. Nagaraj M',
    groups: [
      {
        title: 'Arthroscopy',
        note: 'Keyhole surgery for the knee, shoulder and hip.',
        items: [
          { name: 'ACL Repair / Reconstruction', desc: 'Repair or reconstruction of the anterior cruciate ligament of the knee.' },
          { name: 'PCL Repair / Reconstruction', desc: 'Repair or reconstruction of the posterior cruciate ligament of the knee.' },
          { name: 'Cruciate Ligament Reconstruction (Artificial Graft)', desc: 'Ligament reconstruction using a synthetic graft, where suitable.' },
          { name: 'Meniscus Repair', desc: 'Arthroscopic repair of a torn meniscus — the knee’s cushioning cartilage.' },
          { name: 'Meniscal Root Repair / Reconstruction', desc: 'Re-attaching or rebuilding a meniscus torn at its root.' },
          { name: 'Meniscus Transplant', desc: 'Replacing a damaged or missing meniscus with a donor graft.' },
          { name: 'Rotator Cuff Repair', desc: 'Arthroscopic repair of torn shoulder tendons.' },
          { name: 'Bankart Repair', desc: 'Repair of the shoulder’s labrum after dislocation.' },
          { name: 'Shoulder Instability Treatment', desc: 'Care for a shoulder that slips or dislocates repeatedly.' },
          { name: 'Hip Arthroscopy (FAI)', desc: 'Keyhole treatment for femoroacetabular impingement of the hip.' },
        ],
      },
      {
        title: 'Joint replacement',
        note: 'Arthroplasty for the knee, hip, shoulder and elbow.',
        items: [
          { name: 'Total & Partial Knee Replacement', desc: 'Replacing all or part of a worn knee joint.' },
          { name: 'Robotic / Computer-Assisted Knee Replacement', desc: 'Knee replacement planned and guided with robotic or computer navigation.' },
          { name: 'Hip Replacement', desc: 'Replacing a damaged hip joint with an artificial implant.' },
          { name: 'Robotic Hip Replacement', desc: 'Hip replacement performed with robotic assistance.' },
          { name: 'Computer-Assisted Hip Replacement', desc: 'Hip replacement guided by computer navigation for implant positioning.' },
          { name: 'Total / Reverse Shoulder Replacement', desc: 'Anatomical or reverse replacement of the shoulder joint.' },
          { name: 'Elbow Replacement', desc: 'Replacing a damaged elbow joint.' },
        ],
      },
      {
        title: 'Trauma & fracture care',
        items: [
          { name: 'Orthopaedic Trauma', desc: 'Care for fractures, joint injuries and urgent bone conditions.' },
          { name: 'Poly Trauma Management', desc: 'Coordinated treatment of multiple injuries to bones, joints and soft tissue.' },
          { name: 'Complex & Revision Trauma', desc: 'Surgery for complex fractures and revision of earlier fracture fixation.' },
        ],
      },
      {
        title: 'Spine, sports & joint conditions',
        items: [
          { name: 'Sports Injuries', desc: 'Diagnosis, treatment and recovery planning for sports-related injuries.' },
          { name: 'Spine Surgeries', desc: 'Surgical care for disc problems, spinal deformities and spinal injuries.' },
          { name: 'Rheumatoid Arthritis Treatment', desc: 'Orthopaedic management of joints affected by rheumatoid arthritis.' },
          { name: 'Tennis Elbow Treatment', desc: 'Care for pain on the outer side of the elbow from tendon overuse.' },
          { name: 'Plantar Fasciitis Treatment', desc: 'Heel-pain care including rehabilitation and orthotics.' },
        ],
      },
      {
        title: 'Children & deformity',
        items: [
          { name: 'Pediatric Orthopaedics', desc: 'Bone and joint care for children, including growth-related conditions.' },
          { name: 'Pediatric Deformity Surgeries', desc: 'Surgical correction of limb and joint deformities in children.' },
          { name: 'Deformity Correction', desc: 'Correcting bone and joint deformities to improve alignment and function.' },
        ],
      },
    ],
  },
]

export const treatmentNames = (specialityValue) =>
  specialities
    .filter((s) => !specialityValue || s.value === specialityValue)
    .flatMap((s) => s.groups.flatMap((g) => g.items.map((i) => i.name)))

export const countTreatments = (s) => s.groups.reduce((n, g) => n + g.items.length, 0)
