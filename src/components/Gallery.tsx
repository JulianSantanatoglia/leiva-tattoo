import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { instagramUrl } from '../config/artist'
import { gallery, type GalleryItem } from '../data/gallery'
import { styleName, tattooStyles, type StyleKey } from '../data/tattooStyles'
import { getLenis } from '../utils/scroll'
import { ArtImage } from './ArtImage'
import { InkLink, SectionHeader } from './ui'

const EASE = [0.16, 1, 0.3, 1] as const
const meta = (item: GalleryItem) => [...item.styles.map((s) => styleName[s]), item.zone].filter(Boolean).join(' · ')

function Lightbox({
  items,
  index,
  onClose,
  onStep,
}: {
  items: GalleryItem[]
  index: number
  onClose: () => void
  onStep: (d: number) => void
}) {
  const item = items[index]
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
      className="fixed inset-0 z-[70] flex flex-col bg-ink/97"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: EASE }}
    >
      <div className="shell label flex h-16 shrink-0 items-center justify-between text-smoke">
        <span>
          <span className="text-bone">{item.id}</span> / {String(items.length).padStart(2, '0')}
        </span>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="flex min-h-11 items-center gap-3 border border-line px-4 text-bone transition-colors hover:border-gold hover:text-gold"
        >
          Cerrar <span aria-hidden="true" className="text-lg leading-none">✕</span>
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
            transition={{ duration: 0.45, ease: EASE }}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="max-h-full"
              style={{ width: `min(100%, calc((100svh - 11rem) * ${item.width / item.height}))` }}
            >
              <ArtImage
                src={item.src}
                alt={item.alt}
                style={item.styles[0]}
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
          <span className="serif text-xl text-bone normal-case">{item.title}</span>
          <br />
          {meta(item)}
        </p>
        <button type="button" onClick={() => onStep(1)} className="ink-btn min-h-11 px-4" aria-label="Pieza siguiente">
          Siguiente
        </button>
      </div>
    </motion.div>
  )
}

function Card({ item, onOpen, delay }: { item: GalleryItem; onOpen: () => void; delay: number }) {
  const reduce = useReducedMotion()
  return (
    <motion.li
      layout={!reduce}
      initial={reduce ? false : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.5, ease: EASE, delay }}
    >
      <button
        type="button"
        onClick={onOpen}
        className="group block w-full overflow-hidden rounded-[4px] bg-coal text-left"
        aria-label={`Ver pieza ${item.id}: ${item.title}, ${meta(item)}`}
      >
        <div className="relative aspect-[4/5] overflow-hidden">
          <ArtImage
            src={item.src}
            alt={item.alt}
            style={item.styles[0]}
            seed={item.seed}
            width={item.width}
            height={item.height}
            className="!aspect-auto h-full w-full"
            imgClassName="transition-transform duration-[1.2s] ease-[var(--ease-out-soft)] group-hover:scale-[1.05]"
          />
          <span className="label absolute top-3 left-3 bg-ink/80 px-2 py-1 text-bone">{item.id}</span>
        </div>
        <div className="p-4">
          <p className="serif text-xl text-bone md:text-2xl">{item.title}</p>
          <p className="label mt-2 text-smoke">{meta(item)}</p>
        </div>
      </button>
    </motion.li>
  )
}

type Filter = 'all' | StyleKey

export function Gallery() {
  const [filter, setFilter] = useState<Filter>('all')
  const [open, setOpen] = useState<number | null>(null)

  const items = filter === 'all' ? gallery : gallery.filter((g) => g.styles.includes(filter))
  const bn = items.filter((g) => g.tone === 'bn')
  const color = items.filter((g) => g.tone === 'color')
  // Solo se separa en dos columnas cuando hay fotos de ambos tonos (B/N a la izquierda, color a la derecha).
  const split = gallery.some((g) => g.tone === 'bn') && gallery.some((g) => g.tone === 'color')
  const ordered = split ? [...bn, ...color] : items

  const close = () => setOpen(null)
  const step = (d: number) => setOpen((i) => (i === null ? i : (i + d + ordered.length) % ordered.length))

  const grid = (list: GalleryItem[], cols: string, offset = 0) => (
    <ul className={`grid gap-3 md:gap-4 ${cols}`}>
      <AnimatePresence mode="popLayout">
        {list.map((g, i) => (
          <Card key={g.id} item={g} delay={i * 0.04} onOpen={() => setOpen(offset + i)} />
        ))}
      </AnimatePresence>
    </ul>
  )

  return (
    <section id="trabajos" aria-labelledby="trabajos-title" className="relative bg-ink/80 py-24 md:py-36">
      <SectionHeader
        id="trabajos-title"
        index="01"
        label="Trabajos"
        title="Mi"
        accent="trabajo"
        intro="Algunas de mis piezas recientes. Cada una empezó como una conversación y un boceto en papel. Toca una pieza para verla completa."
      />

      <div className="shell mt-12 md:mt-16">
        <div role="group" aria-label="Filtrar por estilo" className="flex flex-wrap gap-2">
          {([{ key: 'all', title: 'Todos' }, ...tattooStyles] as { key: Filter; title: string }[]).map((f) => {
            const on = filter === f.key
            return (
              <button
                key={f.key}
                type="button"
                aria-pressed={on}
                onClick={() => setFilter(f.key)}
                className={`label min-h-11 rounded-full border px-5 transition-colors duration-300 ${
                  on ? 'border-bone bg-bone text-ink' : 'border-line text-bone/80 hover:border-gold hover:text-gold'
                }`}
              >
                {f.title}
              </button>
            )
          })}
        </div>

        <div className="mt-8 md:mt-10">
          {items.length === 0 ? (
            <p className="border border-dashed border-line p-8 text-center text-bone/70">
              Pronto subiré piezas de este estilo. Mientras tanto, tienes más trabajos en Instagram.
            </p>
          ) : split ? (
            <div className="grid grid-cols-2 gap-3 md:gap-8">
              <div>
                <p className="label mb-4 text-smoke">Blanco y negro</p>
                {grid(bn, 'grid-cols-1 lg:grid-cols-2')}
              </div>
              <div>
                <p className="label mb-4 text-smoke">Color</p>
                {grid(color, 'grid-cols-1 lg:grid-cols-2', bn.length)}
              </div>
            </div>
          ) : (
            grid(items, 'grid-cols-2 lg:grid-cols-4')
          )}
        </div>

        <div className="mt-12 flex justify-center">
          <InkLink href={instagramUrl} target="_blank" rel="noopener noreferrer">
            Más trabajos en Instagram ↗
          </InkLink>
        </div>
      </div>

      <AnimatePresence>
        {open !== null && ordered[open] && <Lightbox items={ordered} index={open} onClose={close} onStep={step} />}
      </AnimatePresence>
    </section>
  )
}
