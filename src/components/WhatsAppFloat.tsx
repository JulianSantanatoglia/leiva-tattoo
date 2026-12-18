import { motion, useMotionValueEvent, useScroll } from 'motion/react'
import { useState } from 'react'
import { whatsappUrl } from '../utils/whatsapp'

/** Botón flotante de WhatsApp: aparece al dejar atrás la portada, abajo a la derecha. */
export function WhatsAppFloat() {
  const { scrollY } = useScroll()
  const [show, setShow] = useState(false)
  useMotionValueEvent(scrollY, 'change', (v) => setShow(v > window.innerHeight * 0.6))

  return (
    <motion.a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbeme por WhatsApp"
      tabIndex={show ? 0 : -1}
      aria-hidden={!show}
      className="fixed right-4 bottom-4 z-40 flex min-h-12 items-center gap-2 rounded-full bg-whatsapp px-5 font-semibold text-[#0b2614] shadow-[0_8px_30px_rgba(0,0,0,0.45)] md:right-6 md:bottom-6"
      initial={false}
      animate={{ opacity: show ? 1 : 0, y: show ? 0 : 24, pointerEvents: show ? 'auto' : 'none' }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 fill-current">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.87 9.87 0 0 0 4.74 1.21h.01c5.46 0 9.9-4.45 9.9-9.91A9.85 9.85 0 0 0 12.04 2Zm5.8 14.13c-.24.69-1.42 1.32-1.96 1.37-.5.05-1.13.07-1.82-.11a16.6 16.6 0 0 1-1.65-.61c-2.9-1.25-4.8-4.17-4.94-4.36-.14-.19-1.18-1.57-1.18-2.99s.75-2.12 1.01-2.41c.27-.29.58-.36.78-.36h.56c.18 0 .42-.07.66.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.13.58.17.29.74 1.22 1.59 1.97 1.09.97 2.01 1.27 2.3 1.41.29.14.46.12.63-.07.17-.19.72-.84.92-1.13.19-.29.38-.24.65-.14.26.1 1.68.79 1.97.94.29.14.48.22.55.34.07.12.07.69-.17 1.38Z" />
      </svg>
      WhatsApp
    </motion.a>
  )
}
