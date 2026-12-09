import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useLayoutEffect, useRef, useState } from 'react'
import { BODY_VIEWBOX, bodyViews, type BodyView } from '../data/bodyMap'
import type { PainZone } from '../data/content'
import { painColor } from '../utils/pain'

const EASE = [0.16, 1, 0.3, 1] as const
const { width: W, height: H } = BODY_VIEWBOX
const MIRROR = `matrix(-1 0 0 1 ${W} 0)`
const pad = (n: number) => String(n).padStart(2, '0')

/** Nivel medio redondeado de una zona: decide la densidad del punteado. */
const levelOf = (zone?: PainZone) => (zone ? Math.round((zone.range[0] + zone.range[1]) / 2) : 2)
const patternId = (level: number) => `pain-dots-${level}`

type Center = { x: number; y: number; top: number }
type Centers = Record<string, Center>

/** Patrones de puntillismo: cuanto más dolor, puntos más grandes, densos y rojos. */
function DotPatterns() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
      <defs>
        {Array.from({ length: 10 }, (_, i) => {
          const level = i + 1
          return (
            <pattern
              key={level}
              id={patternId(level)}
              width="3.4"
              height="3.4"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(45)"
            >
              <circle cx="1.7" cy="1.7" r={0.3 + level * 0.11} fill={painColor(level)} fillOpacity={0.6 + level * 0.04} />
            </pattern>
          )
        })}
      </defs>
    </svg>
  )
}

type FigureProps = {
  view: BodyView
  zones: Record<string, PainZone>
  selected: string
  hovered: string | null
  onSelect: (id: string) => void
  onHover: (key: string | null) => void
}

function Figure({ view, zones, selected, hovered, onSelect, onHover }: FigureProps) {
  const reduce = useReducedMotion()
  const svgRef = useRef<SVGSVGElement>(null)
  const [centers, setCenters] = useState<Centers>({})

  // Centro de cada región (ya reflejada) para colocar el marcador y la etiqueta flotante.
  useLayoutEffect(() => {
    const svg = svgRef.current
    if (!svg) return
    const next: Centers = {}
    svg.querySelectorAll<SVGPathElement>('[data-key]').forEach((el) => {
      const box = el.getBBox()
      const cx = box.x + box.width / 2
      const mirrored = el.dataset.mirror === 'true'
      next[el.dataset.key!] = { x: mirrored ? W - cx : cx, y: box.y + box.height / 2, top: box.y }
    })
    setCenters(next)
  }, [])

  const instances = view.regions.flatMap((r, i) =>
    (r.mirror ? [false, true] : [false]).map((mirrored) => ({
      ...r,
      mirrored,
      key: `${view.id}-${i}-${mirrored ? 'r' : 'l'}`,
    })),
  )
  const hoveredInstance = instances.find((r) => r.key === hovered)
  const hoveredZone = hoveredInstance ? zones[hoveredInstance.zone] : undefined
  const hoveredCenter = hoveredInstance ? centers[hoveredInstance.key] : undefined
  const selectedCenters = instances.filter((r) => r.zone === selected).map((r) => ({ key: r.key, c: centers[r.key] }))

  return (
    <figure className="relative">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${W} ${H}`}
        className="block h-auto w-full overflow-visible"
        role="img"
        aria-label={`Silueta ${view.label.toLowerCase()} del cuerpo con las zonas coloreadas según la intensidad del dolor`}
      >
        {/* Eje y marcas de medida: guiño a plantilla de dibujo técnico. */}
        <g aria-hidden="true" stroke="var(--color-line)" strokeWidth="0.5">
          <line x1={W / 2} y1="0" x2={W / 2} y2={H} strokeDasharray="2 4" />
          {Array.from({ length: 9 }, (_, i) => (
            <line key={i} x1="4" x2={i % 2 ? 8 : 12} y1={20 + i * 50} y2={20 + i * 50} />
          ))}
        </g>

        {/* Relleno punteado por intensidad */}
        <motion.g
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-15% 0px' }}
          transition={{ duration: 1.4, ease: EASE, delay: 0.6 }}
        >
          {instances.map((r) => {
            const isSel = r.zone === selected
            const isHover = hoveredInstance?.zone === r.zone
            return (
              <g key={r.key} transform={r.mirrored ? MIRROR : undefined}>
                <motion.path
                  d={r.d}
                  fill={`url(#${patternId(levelOf(zones[r.zone]))})`}
                  initial={false}
                  animate={{ opacity: isSel || isHover ? 1 : 0.8 }}
                  transition={{ duration: 0.5, ease: EASE }}
                />
              </g>
            )
          })}
        </motion.g>

        {/* Zona elegida: se "entinta" entera. */}
        <g>
          {instances.map((r) => (
            <g key={r.key} transform={r.mirrored ? MIRROR : undefined}>
              <motion.path
                d={r.d}
                fill={painColor(levelOf(zones[r.zone]))}
                initial={false}
                animate={{ opacity: r.zone === selected ? 1 : 0 }}
                transition={{ duration: 0.6, ease: EASE }}
                style={{ pointerEvents: 'none' }}
              />
            </g>
          ))}
        </g>

        {/* Contornos que se dibujan al entrar en pantalla; también son la zona de clic. */}
        <g>
          {instances.map((r, i) => {
            const isSel = r.zone === selected
            const isHover = hoveredInstance?.zone === r.zone
            return (
              <g key={r.key} transform={r.mirrored ? MIRROR : undefined}>
              <motion.path
                data-key={r.key}
                data-mirror={r.mirrored}
                d={r.d}
                fill="transparent"
                strokeLinejoin="round"
                className="cursor-pointer"
                initial={reduce ? false : { pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, margin: '-15% 0px' }}
                animate={{
                  stroke: isSel || isHover ? 'var(--color-bone)' : 'var(--color-iron)',
                  strokeWidth: isSel ? 0.9 : 0.6,
                }}
                transition={{
                  pathLength: { duration: 1.6, ease: EASE, delay: 0.1 + (i % 12) * 0.04 },
                  default: { duration: 0.4 },
                }}
                onClick={() => onSelect(r.zone)}
                onPointerEnter={(e) => e.pointerType === 'mouse' && onHover(r.key)}
                onPointerLeave={() => onHover(null)}
              />
              </g>
            )
          })}
        </g>

        {view.id === 'front' && (
          <g pointerEvents="none" aria-hidden="true">
            {/* Ombligo */}
            <circle cx="100" cy="176" r="1" fill="var(--color-ink)" />
            {/* Ojos y boca: dejan claro a primera vista que es la vista frontal. */}
            {[-1, 1].map((side) => (
              <g key={side} transform={side === 1 ? MIRROR : undefined}>
                <path d="M90.5 30 Q94 27.6 97.5 30 Q94 32.4 90.5 30 Z" fill="var(--color-ink)" stroke="var(--color-smoke)" strokeWidth="0.5" />
                <circle cx="94" cy="30" r="0.9" fill="var(--color-bone)" />
              </g>
            ))}
            <path d="M96 42.5 Q100 44.2 104 42.5" fill="none" stroke="var(--color-smoke)" strokeWidth="0.5" strokeLinecap="round" />
          </g>
        )}

        {/* Marcador de la zona elegida: punto de tinta y onda que late. */}
        <g pointerEvents="none">
          {selectedCenters.map(({ key, c }) =>
            c ? (
              <g key={`${key}-${selected}`} transform={`translate(${c.x} ${c.y})`}>
                <motion.circle
                  r="10"
                  fill="none"
                  stroke="var(--color-bone)"
                  strokeWidth="0.6"
                  initial={{ scale: 0.2, opacity: 0.9 }}
                  animate={{ scale: 2.4, opacity: 0 }}
                  transition={
                    reduce ? { duration: 0 } : { duration: 1.8, ease: 'easeOut', repeat: Infinity, repeatDelay: 0.4 }
                  }
                />
                <motion.circle
                  r="2.4"
                  fill="var(--color-ink)"
                  stroke="var(--color-ink)"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5, ease: EASE, delay: 0.15 }}
                />
              </g>
            ) : null,
          )}
        </g>
      </svg>

      {/* Etiqueta flotante al pasar el ratón */}
      <AnimatePresence>
        {hoveredZone && hoveredCenter && (
          <motion.div
            key={hovered}
            className="label pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full border border-line bg-ink/90 px-2.5 py-1.5 whitespace-nowrap text-bone backdrop-blur-sm"
            style={{ left: `${(hoveredCenter.x / W) * 100}%`, top: `calc(${(hoveredCenter.top / H) * 100}% - 6px)` }}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE }}
          >
            {hoveredZone.name} <span className="text-smoke">{pad(hoveredZone.range[0])}–{pad(hoveredZone.range[1])}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <figcaption className="label mt-4 flex items-center justify-center gap-2 text-smoke">
        <span className="text-bone">{view.id === 'front' ? 'A' : 'B'}</span>
        <span aria-hidden="true" className="h-px w-4 bg-iron" />
        {view.label}
      </figcaption>
    </figure>
  )
}

export function BodyMap({
  zones,
  selected,
  onSelect,
}: {
  zones: PainZone[]
  selected: string
  onSelect: (id: string) => void
}) {
  const [hovered, setHovered] = useState<string | null>(null)
  const byId = Object.fromEntries(zones.map((z) => [z.id, z]))

  return (
    <div>
      <DotPatterns />
      <div className="mx-auto grid max-w-136 grid-cols-2 gap-4 md:gap-8">
        {bodyViews.map((view) => (
          <Figure
            key={view.id}
            view={view}
            zones={byId}
            selected={selected}
            hovered={hovered}
            onSelect={onSelect}
            onHover={setHovered}
          />
        ))}
      </div>

      {/* Leyenda: densidad del punteado = intensidad */}
      <div className="label mx-auto mt-10 flex max-w-136 items-center justify-between gap-4 border-t border-line pt-5 text-smoke">
        <span>Llevadero</span>
        <span className="flex items-center gap-1.5" aria-hidden="true">
          {[2, 4, 6, 8, 10].map((level) => (
            <svg key={level} viewBox="0 0 14 14" className="size-5 border border-line md:size-6">
              <rect width="14" height="14" fill={`url(#${patternId(level)})`} />
            </svg>
          ))}
        </span>
        <span>Intenso</span>
      </div>
    </div>
  )
}
