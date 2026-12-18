import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { painZones } from '../data/content'
import { painColor } from '../utils/pain'
import { scrollToId } from '../utils/scroll'
import { BodyMap } from './BodyMap'
import { InkButton, Reveal, SectionHeader } from './ui'

const EASE = [0.16, 1, 0.3, 1] as const
const pad = (n: number) => String(n).padStart(2, '0')

/** Ranking de la más intensa a la más llevadera (por máximo y, a igualdad, por mínimo). */
const ranking = [...painZones].sort((a, b) => b.range[1] - a.range[1] || b.range[0] - a.range[0])

/** `onConsult` lleva a la consulta con la zona elegida ya marcada. */
export function PainScale({ onConsult }: { onConsult: (zone: string) => void }) {
  const [selectedId, setSelectedId] = useState('costillas')
  const zone = painZones.find((z) => z.id === selectedId) ?? painZones[0]
  const [min, max] = zone.range

  /** Desde la tabla: elige la zona y sube al mapa para verla. */
  const pickFromTable = (id: string) => {
    setSelectedId(id)
    scrollToId('dolor-mapa')
  }

  return (
    <section id="dolor" aria-labelledby="dolor-title" className="relative border-t border-line bg-ink/85 py-24 md:py-36">
      <SectionHeader
        id="dolor-title"
        index="04"
        label="Escala de dolor"
        title="¿Cuánto duele?"
        intro={
          <>
            La pregunta que todo el mundo hace. <strong className="font-semibold text-bone">Toca una zona del cuerpo</strong> y
            te cuento qué suele esperarse y cómo prepararte. Escala orientativa del 1 al 10, siendo 10 lo máximo.
          </>
        }
      />

      <div id="dolor-mapa" className="shell mt-14 grid scroll-mt-20 gap-14 md:mt-20 md:grid-cols-12 md:gap-10">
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
                      className="display text-[25vw] tabular-nums [grid-area:1/1] md:text-[9vw] xl:text-[9rem]"
                      initial={{ y: '100%' }}
                      animate={{ y: '0%' }}
                      exit={{ y: '-100%' }}
                      transition={{ duration: 0.75, ease: EASE }}
                    >
                      {pad(min)}
                      <span className="text-mute">—</span>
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
                  <p className="label text-smoke">Por qué duele</p>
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
                    className={`label min-h-10 border px-3 transition-colors duration-500 ${
                      on ? 'border-bone bg-bone text-ink' : 'border-line text-smoke hover:border-gold hover:text-gold'
                    }`}
                  >
                    {z.name}
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Ranking completo de zonas: de la más intensa a la más llevadera. */}
      <div className="shell mt-20 md:mt-28">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h3 className="display text-4xl md:text-5xl">Ranking de zonas</h3>
          <p className="label text-smoke">De la más intensa a la más llevadera · toca una para verla en el mapa</p>
        </div>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-left">
            <thead>
              <tr className="label border-b border-line text-smoke">
                <th scope="col" className="w-12 py-3 font-normal">
                  #
                </th>
                <th scope="col" className="py-3 font-normal">
                  Zona
                </th>
                <th scope="col" className="w-24 py-3 font-normal">
                  Nivel
                </th>
                <th scope="col" className="w-[40%] py-3 font-normal">
                  <span className="sr-only">Intensidad</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {ranking.map((z, i) => {
                const on = z.id === zone.id
                return (
                  <tr key={z.id} className={`border-b border-line transition-colors ${on ? 'bg-coal' : ''}`}>
                    <td className="label py-3 text-mute">{pad(i + 1)}</td>
                    <th scope="row" className="py-1 font-normal">
                      <button
                        type="button"
                        onClick={() => pickFromTable(z.id)}
                        className={`min-h-10 text-left transition-colors hover:text-gold ${on ? 'text-gold' : 'text-bone'}`}
                      >
                        {z.name}
                      </button>
                    </th>
                    <td className="label py-3 text-bone tabular-nums">
                      {pad(z.range[0])}–{pad(z.range[1])}
                    </td>
                    <td className="py-3" aria-hidden="true">
                      <div className="grid grid-cols-10 gap-0.5">
                        {Array.from({ length: 10 }, (_, k) => (
                          <span
                            key={k}
                            className="h-2"
                            style={{ backgroundColor: k < z.range[1] ? painColor(k + 1) : 'var(--color-ash)' }}
                          />
                        ))}
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        <p className="serif mt-10 max-w-2xl text-xl leading-snug text-smoke md:text-2xl">
          Referencia subjetiva, no información médica. La experiencia del dolor varía según la persona, la zona y la
          duración de la sesión.
        </p>
      </div>
    </section>
  )
}
