import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useCallback, useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type PointerEvent } from 'react'
import { gallery } from '../data/gallery'
import { styleName } from '../data/tattooStyles'
import { getLenis } from '../utils/scroll'
import { ArtImage } from './ArtImage'
import { Lines, SectionLabel } from './ui'

const EASE = [0.16, 1, 0.3, 1] as const
const pad = (n: number) => String(n).padStart(2, '0')
const TOTAL = pad(gallery.length)

function Lightbox({ index, onClose, onStep }: { index: number; onClose: () => void; onStep: (d: number) => void }) {
  const item = gallery[index]
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    getLenis()?.stop()
    document.documentElement.style.overflow = 'hidden'
    return () => {
      getLenis()?.start()
      document.documentElement.style.overflow = ''
      previous?.focus()
    }
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onStep(1)
      if (e.key === 'ArrowLeft') onStep(-1)
      if (e.key === 'Tab') {
        // Mantiene el foco dentro del diálogo
        const nodes = document.querySelectorAll<HTMLElement>('[data-lightbox] button')
        const first = nodes[0]
        const last = nodes[nodes.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, onStep])

  return (
    <motion.div
      data-lightbox=""
      role="dialog"
      aria-modal="true"
      aria-label={`Pieza ${item.id}: ${item.title}`}
      className="fixed inset-0 z-[70] flex flex-col bg-ink"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: EASE }}
    >
      <div className="shell label flex h-16 shrink-0 items-center justify-between text-smoke">
        <span>
          <span className="text-bone">{item.id}</span> / {TOTAL}
        </span>
        <button ref={closeRef} type="button" onClick={onClose} className="ink-link p-2 text-bone">
          Cerrar
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-5 md:px-24" onClick={onClose}>
        <AnimatePresence mode="wait">
          <motion.div
            key={item.id}
            className="flex h-full max-h-full w-full items-center justify-center"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="max-h-full"
              style={{ width: `min(100%, calc((100svh - 11rem) * ${item.width / item.height}))` }}
            >
              <ArtImage
                src={item.src}
                alt={item.alt}
                style={item.style}
                seed={item.seed}
                width={item.width}
                height={item.height}
                eager
              />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="shell label flex h-24 shrink-0 items-center justify-between gap-4 text-smoke">
        <button type="button" onClick={() => onStep(-1)} className="ink-btn min-h-11 px-4" aria-label="Pieza anterior">
          Anterior
        </button>
        <p className="text-center">
          <span className="text-bone">{item.title}</span>
          <br />
          {styleName[item.style]}
          {item.zone && ` · ${item.zone}`}
        </p>
        <button type="button" onClick={() => onStep(1)} className="ink-btn min-h-11 px-4" aria-label="Pieza siguiente">
          Siguiente
        </button>
      </div>
    </motion.div>
  )
}

/** Flecha fina de trazo, coherente con las líneas de construcción del resto de la web. */
function Arrow({ dir }: { dir: 1 | -1 }) {
  return (
    <svg viewBox="0 0 24 10" className="h-2.5 w-6" aria-hidden="true" style={{ transform: dir === -1 ? 'scaleX(-1)' : undefined }}>
      <path d="M0 5 H22 M17 1 L22 5 L17 9" fill="none" stroke="currentColor" strokeWidth="1" />
    </svg>
  )
}

export function Gallery() {
  const reduce = useReducedMotion()
  const trackRef = useRef<HTMLUListElement>(null)
  const [active, setActive] = useState(0)
  const [open, setOpen] = useState<number | null>(null)
  const drag = useRef({ down: false, moved: false, x: 0, left: 0 })
  const [dragging, setDragging] = useState(false)
  const [tail, setTail] = useState(0)

  /** Solo las piezas (sin el hueco final). */
  const slides = () => (Array.from(trackRef.current?.children ?? []) as HTMLElement[]).slice(0, gallery.length)

  const goTo = useCallback(
    (i: number) => {
      const track = trackRef.current
      const target = track?.children[i] as HTMLElement | undefined
      if (!track || !target) return
      const padLeft = parseFloat(getComputedStyle(track).scrollPaddingLeft) || 0
      track.scrollTo({ left: target.offsetLeft - padLeft, behavior: reduce ? 'auto' : 'smooth' })
    },
    [reduce],
  )

  const step = (d: number) => goTo(Math.min(gallery.length - 1, Math.max(0, active + d)))

  // La pieza activa es la que tiene el borde izquierdo más cerca del inicio del carril.
  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    let frame = 0
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const cs = getComputedStyle(track)
        const padLeft = parseFloat(cs.scrollPaddingLeft) || 0
        const items = (Array.from(track.children) as HTMLElement[]).slice(0, gallery.length)
        // Hueco final justo para que la última pieza también pueda quedar alineada a la izquierda.
        const last = items[items.length - 1]
        setTail(
          Math.max(
            0,
            Math.ceil(track.clientWidth - padLeft - last.offsetWidth - (parseFloat(cs.paddingRight) || 0) - (parseFloat(cs.columnGap) || 0)),
          ),
        )
        const anchor = track.scrollLeft + padLeft
        let best = 0
        let dist = Infinity
        items.forEach((el, i) => {
          const d = Math.abs(el.offsetLeft - anchor)
          if (d < dist) {
            dist = d
            best = i
          }
        })
        setActive(best)
      })
    }
    update()
    track.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      cancelAnimationFrame(frame)
      track.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  // Arrastrar con el ratón (en táctil ya funciona el deslizamiento nativo).
  const onPointerDown = (e: PointerEvent<HTMLUListElement>) => {
    if (e.pointerType !== 'mouse' || e.button !== 0 || !trackRef.current) return
    drag.current = { down: true, moved: false, x: e.clientX, left: trackRef.current.scrollLeft }
  }
  const onPointerMove = (e: PointerEvent<HTMLUListElement>) => {
    const track = trackRef.current
    if (!drag.current.down || !track) return
    const dx = e.clientX - drag.current.x
    if (!drag.current.moved && Math.abs(dx) > 6) {
      drag.current.moved = true
      setDragging(true)
      track.setPointerCapture(e.pointerId)
    }
    if (drag.current.moved) track.scrollLeft = drag.current.left - dx
  }
  const endDrag = () => {
    if (!drag.current.down) return
    drag.current.down = false
    if (drag.current.moved) {
      setDragging(false)
      // Al soltar, encaja en la pieza más cercana.
      requestAnimationFrame(() => {
        const track = trackRef.current
        if (!track) return
        const padLeft = parseFloat(getComputedStyle(track).scrollPaddingLeft) || 0
        const anchor = track.scrollLeft + padLeft
        const nearest = slides().reduce(
          (acc, el, i) => (Math.abs(el.offsetLeft - anchor) < acc.d ? { i, d: Math.abs(el.offsetLeft - anchor) } : acc),
          { i: 0, d: Infinity },
        )
        goTo(nearest.i)
      })
    }
  }

  const onSlideClick = (i: number) => {
    if (drag.current.moved) {
      drag.current.moved = false
      return
    }
    if (i === active) setOpen(i)
    else goTo(i)
  }

  const onTrackKey = (e: ReactKeyboardEvent<HTMLUListElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      step(1)
    }
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      step(-1)
    }
  }

  const close = useCallback(() => setOpen(null), [])
  const lightboxStep = useCallback(
    (d: number) =>
      setOpen((i) => {
        if (i === null) return i
        const next = (i + d + gallery.length) % gallery.length
        goTo(next)
        return next
      }),
    [goTo],
  )

  const item = gallery[active]

  return (
    <section id="work" aria-labelledby="work-title" className="relative overflow-hidden bg-ink/80 py-28 md:py-40">
      <div className="shell grid gap-8 md:grid-cols-12 md:items-end">
        <div className="md:col-span-7">
          <SectionLabel index="03">Trabajos</SectionLabel>
          <h2 id="work-title" className="display mt-8 text-[20vw] md:text-[12vw] xl:text-[12rem]">
            <Lines lines={['Mi', 'trabajo']} from="left" />
          </h2>
        </div>
        <p className="max-w-sm text-[0.95rem] leading-relaxed text-smoke md:col-span-4 md:col-start-9 md:pb-4">
          Algunas de mis piezas recientes. Cada una empezó como una conversación y un boceto en papel.
          <span className="mt-3 block text-bone">Desliza para ver más y toca una pieza para verla completa.</span>
        </p>
      </div>

      {/* Carril de piezas */}
      {/* La entrada la dispara el bloque entero: los hijos heredan "hidden" → "shown". */}
      <motion.div initial={reduce ? false : 'hidden'} whileInView="shown" viewport={{ once: true, amount: 0.2 }}>
      <ul
        ref={trackRef}
        tabIndex={0}
        aria-label="Piezas del portfolio. Usa las flechas para moverte."
        onKeyDown={onTrackKey}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={endDrag}
        className={`relative mt-16 flex gap-4 overflow-x-auto overscroll-x-contain px-5 [scrollbar-width:none] md:mt-24 md:gap-8 md:px-10 xl:px-[max(2.5rem,calc((100vw-1440px)/2+2.5rem))] [&::-webkit-scrollbar]:hidden ${
          dragging ? 'cursor-grabbing select-none' : 'cursor-grab snap-x snap-mandatory scroll-px-5 md:scroll-px-10 xl:scroll-px-[max(2.5rem,calc((100vw-1440px)/2+2.5rem))]'
        }`}
      >
        {gallery.map((g, i) => {
          const on = i === active
          return (
            <li key={g.id} className="shrink-0 snap-start">
              <motion.button
                type="button"
                onClick={() => onSlideClick(i)}
                draggable={false}
                aria-label={`${on ? 'Ver completa' : 'Ir a'} la pieza ${g.id}: ${g.title}, ${styleName[g.style]}${g.zone ? `, ${g.zone}` : ''}`}
                aria-current={on ? 'true' : undefined}
                className="group relative block h-[56svh] max-h-[760px] max-w-[80vw] overflow-hidden text-left md:h-[68svh]"
                style={{ aspectRatio: `${g.width} / ${g.height}` }}
                variants={{
                  hidden: { clipPath: 'inset(0 0 100% 0)' },
                  shown: { clipPath: 'inset(0 0 0% 0)', transition: { duration: 1.3, ease: EASE, delay: Math.min(i, 3) * 0.12 } },
                }}
              >
                <motion.div
                  className="h-full w-full"
                  initial={false}
                  animate={{ opacity: on ? 1 : 0.32, scale: on ? 1 : 0.94 }}
                  transition={{ duration: 0.8, ease: EASE }}
                >
                  <ArtImage
                    src={g.src}
                    alt={g.alt}
                    style={g.style}
                    seed={g.seed}
                    width={g.width}
                    height={g.height}
                    className="pointer-events-none h-full w-full"
                    imgClassName="transition-transform duration-[1.4s] ease-[var(--ease-out-soft)] group-hover:scale-[1.04]"
                  />
                </motion.div>
                {/* Marcas de esquina, como un encuadre de boceto */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-3 transition-opacity duration-700 ${on ? 'opacity-100' : 'opacity-0'}`}
                >
                  <span className="absolute top-0 left-0 size-4 border-t border-l border-bone/70" />
                  <span className="absolute top-0 right-0 size-4 border-t border-r border-bone/70" />
                  <span className="absolute bottom-0 left-0 size-4 border-b border-l border-bone/70" />
                  <span className="absolute right-0 bottom-0 size-4 border-r border-b border-bone/70" />
                </span>
                <span className="label pointer-events-none absolute top-5 left-6 text-bone mix-blend-difference">{g.id}</span>
              </motion.button>
            </li>
          )
        })}
        {/* Hueco final para que la última pieza pueda quedar alineada a la izquierda */}
        <li aria-hidden="true" className="shrink-0" style={{ width: tail }} />
      </ul>
      </motion.div>

      {/* Panel de lectura: número, título y controles */}
      <div className="shell mt-10 md:mt-14">
        <div className="grid grid-cols-[auto_1fr] items-end gap-x-6 gap-y-8 md:grid-cols-12 md:gap-x-10">
          <div className="flex items-end gap-3 md:col-span-3" aria-live="polite">
            <div className="grid overflow-hidden">
              <AnimatePresence initial={false}>
                <motion.span
                  key={item.id}
                  className="display text-[22vw] tabular-nums [grid-area:1/1] md:text-[8vw] xl:text-[8rem]"
                  initial={{ y: '100%' }}
                  animate={{ y: '0%' }}
                  exit={{ y: '-100%' }}
                  transition={{ duration: 0.75, ease: EASE }}
                >
                  {item.id}
                </motion.span>
              </AnimatePresence>
            </div>
            <span className="label pb-3 text-smoke">/ {TOTAL}</span>
          </div>

          <div className="min-w-0 md:col-span-5">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.45, ease: EASE }}
              >
                <p className="serif truncate text-3xl text-bone md:text-5xl">{item.title}</p>
                <p className="label mt-3 text-smoke">
                  {styleName[item.style]}
                  {item.zone && ` · ${item.zone}`}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="col-span-2 flex items-center justify-between gap-3 md:col-span-4 md:justify-end">
            <span className="label text-smoke md:hidden">Desliza</span>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => step(-1)}
                disabled={active === 0}
                className="ink-btn min-h-12 px-5 disabled:pointer-events-none disabled:opacity-30"
                aria-label="Pieza anterior"
              >
                <Arrow dir={-1} />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                disabled={active === gallery.length - 1}
                className="ink-btn min-h-12 px-5 disabled:pointer-events-none disabled:opacity-30"
                aria-label="Pieza siguiente"
              >
                <Arrow dir={1} />
              </button>
            </div>
          </div>
        </div>

        {/* Progreso: una marca por pieza */}
        <div className="mt-8 grid gap-1.5" style={{ gridTemplateColumns: `repeat(${gallery.length}, minmax(0, 1fr))` }}>
          {gallery.map((g, i) => (
            <button
              key={g.id}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Ir a la pieza ${g.id}`}
              className="group relative h-6"
            >
              <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-line transition-colors group-hover:bg-iron" />
              <motion.span
                className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 origin-left bg-bone"
                initial={false}
                animate={{ scaleX: i <= active ? 1 : 0 }}
                transition={{ duration: 0.6, ease: EASE }}
              />
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>{open !== null && <Lightbox index={open} onClose={close} onStep={lightboxStep} />}</AnimatePresence>
    </section>
  )
}
