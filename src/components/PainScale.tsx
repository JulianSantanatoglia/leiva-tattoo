import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { painZones } from '../data/content'
import { painColor } from '../utils/pain'
import { BodyMap } from './BodyMap'
import { InkButton, Lines, Reveal, SectionLabel } from './ui'

const EASE = [0.16, 1, 0.3, 1] as const
const pad = (n: number) => String(n).padStart(2, '0')

/** `onConsult` lleva a la consulta con la zona elegida ya marcada. */
export function PainScale({ onConsult }: { onConsult: (zone: string) => void }) {
  const [selectedId, setSelectedId] = useState('costillas')
  const zone = painZones.find((z) => z.id === selectedId) ?? painZones[0]
  const [min, max] = zone.range

  return (
    <section id="pain" aria-labelledby="pain-title" className="relative border-t border-line bg-ink/85 py-28 md:py-40">
      <div className="shell grid gap-8 md:grid-cols-12 md:items-end">
        <div className="md:col-span-7">
          <SectionLabel index="05">Escala de dolor</SectionLabel>
          <h2 id="pain-title" className="display mt-8 text-[17vw] md:text-[10vw] xl:text-[10rem]">
            <Lines lines={['¿Cuánto', 'duele?']} from="left" />
          </h2>
        </div>
        <p className="max-w-sm text-[0.95rem] leading-relaxed text-smoke md:col-span-4 md:col-start-9 md:pb-4">
          La pregunta que todo el mundo hace. Toca una zona del cuerpo y te cuento qué suele esperarse y cómo prepararte.
        </p>
      </div>

      <div className="shell mt-16 grid gap-14 md:mt-24 md:grid-cols-12 md:gap-10">
        <Reveal className="md:col-span-6">
          <BodyMap zones={painZones} selected={zone.id} onSelect={setSelectedId} />
        </Reveal>

        <div className="md:col-span-6 md:col-start-7">
          <div aria-live="polite">
            <div className="flex items-end justify-between gap-6">
              <div>
                <p className="label text-smoke">{zone.name} · nivel orientativo</p>
                {/* Ambos números ocupan la misma celda: el saliente sube y el entrante aparece, siempre recortados. */}
                <div className="mt-2 grid overflow-hidden">
                  <AnimatePresence initial={false}>
                    <motion.p
                      key={zone.id}
                      className="display text-[27vw] tabular-nums [grid-area:1/1] md:text-[10vw] xl:text-[10rem]"
                      initial={{ y: '100%' }}
                      animate={{ y: '0%' }}
                      exit={{ y: '-100%' }}
                      transition={{ duration: 0.75, ease: EASE }}
                    >
                      {pad(min)}
                      <span className="text-iron">—</span>
                      {pad(max)}
                    </motion.p>
                  </AnimatePresence>
                </div>
              </div>
              <p className="label pb-3 text-smoke">/ 10</p>
            </div>

            {/* Escala 01 ─── 10 */}
            <div className="mt-8" aria-hidden="true">
              <div className="grid grid-cols-10 gap-1.5">
                {Array.from({ length: 10 }, (_, i) => {
                  const level = i + 1
                  const inRange = level >= min && level <= max
                  const below = level < min
                  return (
                    <div key={level} className="relative h-14 bg-ash md:h-16">
                      <motion.div
                        className="absolute inset-0 origin-bottom"
                        style={{ backgroundColor: painColor(level) }}
                        initial={false}
                        animate={{ scaleY: inRange ? 1 : below ? 0.28 : 0, opacity: inRange ? 1 : 0.35 }}
                        transition={{ duration: 0.7, ease: EASE, delay: i * 0.03 }}
                      />
                    </div>
                  )
                })}
              </div>
              <div className="label mt-3 flex justify-between text-smoke">
                <span>01 · Llevadero</span>
                <span>10 · Intenso</span>
              </div>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={zone.id}
                className="mt-12 grid gap-8 sm:grid-cols-2"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.5, ease: EASE }}
              >
                <div className="border-t border-line pt-5">
                  <p className="label text-smoke">La zona</p>
                  <p className="mt-3 leading-relaxed text-bone/90">{zone.note}</p>
                </div>
                <div className="border-t border-line pt-5">
                  <p className="label text-smoke">Para prepararte</p>
                  <p className="mt-3 leading-relaxed text-bone/90">{zone.tip}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <InkButton variant="solid" onClick={() => onConsult(zone.name)} aria-label={`Consultar por un tatuaje en: ${zone.name}`}>
              Consultar por esta zona
            </InkButton>
            <p className="label text-smoke">
              Zona: <span className="text-bone">{zone.name}</span>
            </p>
          </div>

          {/* Alternativa accesible al mapa (teclado y lectores de pantalla) */}
          <div className="mt-14">
            <p className="label text-smoke">O elige de la lista</p>
            <div role="group" aria-label="Zonas del cuerpo" className="mt-4 flex flex-wrap gap-2">
              {painZones.map((z) => {
                const on = z.id === zone.id
                return (
                  <button
                    key={z.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setSelectedId(z.id)}
                    className={`label border px-3 py-2.5 transition-colors duration-500 ${
                      on ? 'border-bone bg-bone text-ink' : 'border-line text-smoke hover:border-iron hover:text-bone'
                    }`}
                  >
                    {z.name}
                  </button>
                )
              })}
            </div>
          </div>

          <p className="serif mt-14 max-w-xl text-xl leading-snug text-smoke md:text-2xl">
            Referencia subjetiva, no información médica. La experiencia del dolor varía según la persona, la zona y la
            duración de la sesión.
          </p>
        </div>
      </div>
    </section>
  )
}
