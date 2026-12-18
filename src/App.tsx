import { MotionConfig } from 'motion/react'
import { useState } from 'react'
import { Booking } from './components/Booking'
import { Contact } from './components/Closing'
import { CookieBanner } from './components/CookieBanner'
import { Faq } from './components/Faq'
import { Gallery } from './components/Gallery'
import { Hero } from './components/Hero'
import { Manifesto, StylesBand } from './components/Manifesto'
import { Navbar } from './components/Navbar'
import { PainScale } from './components/PainScale'
import { Process } from './components/Process'
import { Reviews } from './components/Reviews'
import { StyleSection } from './components/StyleSection'
import { WhatsAppFloat } from './components/WhatsAppFloat'
import { WhatsAppForm } from './components/WhatsAppForm'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import { scrollToId } from './utils/scroll'
import type { Consultation } from './utils/whatsapp'

export default function App() {
  useSmoothScroll()
  // El mapa de dolor puede precargar la zona en el formulario de consulta.
  const [prefill, setPrefill] = useState<{ version: number; data: Consultation }>({ version: 0, data: {} })

  const refine = (data: Consultation) => {
    setPrefill((p) => ({ version: p.version + 1, data }))
    requestAnimationFrame(() => scrollToId('consulta'))
  }

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="label fixed top-3 left-3 z-[80] -translate-y-20 bg-bone px-4 py-3 text-ink focus:translate-y-0"
      >
        Saltar al contenido
      </a>
      <div className="grain" aria-hidden="true" />
      <Navbar />
      <main id="main" className="relative z-10">
        <Hero />
        <StylesBand />
        <Manifesto />
        <Gallery />
        <StyleSection />
        <Process />
        <PainScale onConsult={(zone) => refine({ zone })} />
        <Booking />
        <Reviews />
        <Faq />
        <WhatsAppForm key={prefill.version} initial={prefill.data} />
        <Contact />
      </main>
      <WhatsAppFloat />
      <CookieBanner />
    </MotionConfig>
  )
}
