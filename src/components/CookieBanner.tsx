import { AnimatePresence, motion } from 'motion/react'
import { setConsent, useConsent } from '../utils/consent'

const EASE = [0.16, 1, 0.3, 1] as const

/**
 * Aviso de cookies. Aceptar y rechazar tienen el mismo peso (criterio de la AEPD).
 * Va por encima del botón flotante de WhatsApp hasta que se elige.
 */
export function CookieBanner() {
  const { bannerOpen, consent } = useConsent()

  return (
    <AnimatePresence>
      {bannerOpen && (
        <motion.section
          role="region"
          aria-label="Aviso de cookies"
          className="fixed inset-x-3 bottom-3 z-[55] rounded-[4px] border border-line bg-coal/97 p-5 shadow-[0_12px_40px_rgba(0,0,0,0.55)] backdrop-blur-sm sm:right-auto sm:left-6 sm:bottom-6 sm:max-w-md"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.45, ease: EASE }}
        >
          <p className="label text-gold">Cookies</p>
          <p className="mt-3 text-[0.95rem] leading-relaxed text-bone/85">
            Esta web solo usa cookies de terceros para mostrarte el <strong className="text-bone">mapa de Google Maps</strong>{' '}
            con la ubicación del estudio. Si las rechazas, el mapa no se carga, pero puedes abrir la ruta en Google Maps
            igualmente.{' '}
            <a href="/cookies.html" className="text-bone underline underline-offset-2 hover:text-gold">
              Más información
            </a>
          </p>
          {consent && (
            <p className="label mt-3 text-smoke">Ahora mismo: {consent === 'granted' ? 'aceptadas' : 'rechazadas'}</p>
          )}
          <div className="mt-5 grid grid-cols-2 gap-3">
            <button type="button" onClick={() => setConsent('denied')} className="ink-btn min-h-11 px-4">
              Rechazar
            </button>
            <button type="button" onClick={() => setConsent('granted')} className="ink-btn ink-btn--solid min-h-11 px-4">
              Aceptar
            </button>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  )
}
