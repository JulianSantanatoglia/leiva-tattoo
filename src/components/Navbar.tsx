import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { instagramUrl, tattooArtist } from '../config/artist'
import { navLinks } from '../data/navigation'
import { getLenis, scrollToId } from '../utils/scroll'
import { whatsappUrl } from '../utils/whatsapp'

const EASE = [0.16, 1, 0.3, 1] as const


/** Logo de texto: «LEIVA TATTOO» en hueso + «INK» en dorado. */
export function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`display leading-none tracking-normal ${className}`}>
      Leiva Tattoo <span className="text-gold">Ink</span>
    </span>
  )
}

export function Navbar() {
  const { scrollY, scrollYProgress } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const firstLinkRef = useRef<HTMLAnchorElement>(null)

  useMotionValueEvent(scrollY, 'change', (v) => setScrolled(v > 48))

  useEffect(() => {
    const lenis = getLenis()
    if (!open) {
      lenis?.start()
      return
    }
    lenis?.stop()
    document.documentElement.style.overflow = 'hidden'
    firstLinkRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.documentElement.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const go = (id: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    setOpen(false)
    getLenis()?.start()
    // Deja el ancla en la URL para que el enlace se pueda compartir (#trabajos, #contacto…).
    history.replaceState(null, '', id === 'top' ? location.pathname : `#${id}`)
    requestAnimationFrame(() => scrollToId(id))
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`border-b transition-colors duration-500 ${
          scrolled || open ? 'border-line bg-ink/95 backdrop-blur-sm' : 'border-transparent bg-transparent'
        }`}
      >
        <nav aria-label="Principal" className="shell flex h-16 items-center justify-between gap-6">
          <a href="#top" onClick={go('top')} aria-label={`${tattooArtist.brand}, volver al inicio`}>
            <Logo className="text-[1.35rem]" />
          </a>

          <ul className="label hidden items-center gap-6 xl:flex 2xl:gap-8">
            {navLinks.map((l, i) => (
              <li key={l.id}>
                <a href={`#${l.id}`} onClick={go(l.id)} className="ink-link text-bone">
                  <span className="mr-1.5 hidden text-mute 2xl:inline">0{i + 1}</span>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="ink-btn ink-btn--solid hidden min-h-10 px-4 sm:inline-flex"
            >
              Pide cita
            </a>
            <button
              ref={toggleRef}
              type="button"
              className="label -mr-2 p-2 text-bone xl:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
            >
              {open ? 'Cerrar' : 'Menú'}
            </button>
          </div>
        </nav>

        <motion.div
          aria-hidden="true"
          className="absolute bottom-0 left-0 h-px w-full origin-left bg-gold"
          style={{ scaleX: scrollYProgress }}
        />
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-x-0 top-16 bottom-0 flex flex-col justify-between overflow-y-auto bg-ink px-5 pt-8 pb-8 xl:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <ul className="space-y-1">
              {navLinks.map((l, i) => (
                <motion.li
                  key={l.id}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, ease: EASE, delay: 0.12 + i * 0.05 }}
                >
                  <a
                    ref={i === 0 ? firstLinkRef : undefined}
                    href={`#${l.id}`}
                    onClick={go(l.id)}
                    className="flex items-baseline gap-4 py-1"
                  >
                    <span className="label text-gold">0{i + 1}</span>
                    <span className="display text-[12vw]">{l.label}</span>
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="mt-8 space-y-6">
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="ink-btn ink-btn--solid w-full">
                Pide cita por WhatsApp
              </a>
              <div className="label flex justify-between gap-4 border-t border-line pt-6 text-smoke">
                <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="text-bone">
                  @{tattooArtist.instagram}
                </a>
                <span className="text-right">{tattooArtist.studio}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
