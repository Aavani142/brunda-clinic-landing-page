import { useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { AppointmentProvider } from './components/appointment/AppointmentContext'
import Navbar from './components/Navbar'
import FloatingContact from './components/FloatingContact'
import Hero from './sections/Hero'
import TrustStrip from './sections/TrustStrip'
import About from './sections/About'
import Doctors from './sections/Doctors'
import Treatments from './sections/Treatments'
import WhyBrunda from './sections/WhyBrunda'
import Facilities from './sections/Facilities'
import Faq from './sections/Faq'
import Visit from './sections/Visit'
import FinalCta from './sections/FinalCta'
import Footer from './sections/Footer'

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [treatmentTab, setTreatmentTab] = useState('ortho')

  return (
    <MotionConfig reducedMotion="user">
      <AppointmentProvider>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-[3px] focus:bg-navy-900 focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
        <main id="main">
          <Hero />
          <TrustStrip />
          <About />
          <Doctors />
          <Treatments activeTab={treatmentTab} setActiveTab={setTreatmentTab} />
          <WhyBrunda />
          <Facilities />
          <Faq />
          <Visit />
          <FinalCta />
        </main>
        <Footer />
        <FloatingContact hidden={menuOpen} />
      </AppointmentProvider>
    </MotionConfig>
  )
}
