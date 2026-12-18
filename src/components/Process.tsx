import { motion, useReducedMotion } from 'motion/react'
import { processSteps } from '../data/content'
import { SectionHeader } from './ui'

const EASE = [0.16, 1, 0.3, 1] as const

export function Process() {
  const reduce = useReducedMotion()

  return (
    <section id="proceso" aria-labelledby="proceso-title" className="relative border-t border-line bg-ink py-24 md:py-36">
      <SectionHeader
        id="proceso-title"
        index="03"
        label="Proceso"
        title="Así"
        accent="trabajamos"
        intro="De la primera idea al tatuaje curado, sin sorpresas: sabes qué sigue en cada paso."
      />

      <ol className="shell mt-12 grid gap-3 sm:grid-cols-2 md:mt-16 md:gap-4 lg:grid-cols-4">
        {processSteps.map((s, i) => (
          <motion.li
            key={s.index}
            className="relative overflow-hidden rounded-[4px] border border-line bg-coal p-6"
            initial={reduce ? false : 'hidden'}
            whileInView="shown"
            viewport={{ once: true, amount: 0.3 }}
            variants={{
              hidden: { opacity: 0, y: 20 },
              shown: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE, delay: i * 0.08 } },
            }}
          >
            {/* Línea dorada que se dibuja al entrar, como el trazo de un paso al siguiente. */}
            <motion.span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-px origin-left bg-gold"
              variants={{
                hidden: { scaleX: 0 },
                shown: { scaleX: 1, transition: { duration: 1, ease: EASE, delay: 0.2 + i * 0.12 } },
              }}
            />
            <p className="display text-5xl text-transparent [-webkit-text-stroke:1px_var(--color-gold)]">{s.index}</p>
            <h3 className="mt-5 text-lg font-semibold text-bone">{s.title}</h3>
            <p className="mt-3 text-[0.95rem] leading-relaxed text-bone/75">{s.text}</p>
          </motion.li>
        ))}
      </ol>
    </section>
  )
}
