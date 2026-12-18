import { motion, useReducedMotion } from 'motion/react'
import { tattooStyles } from '../data/tattooStyles'
import { SectionHeader } from './ui'

const EASE = [0.16, 1, 0.3, 1] as const

export function StyleSection() {
  const reduce = useReducedMotion()

  return (
    <section id="estilos" aria-labelledby="estilos-title" className="relative border-t border-line bg-ink/80 py-24 md:py-36">
      <SectionHeader
        id="estilos-title"
        index="02"
        label="Estilos"
        title="Una tinta."
        accent="cuatro lenguajes"
        intro={
          <>
            Estos son mis estilos. Trabajo sobre todo en negro y grises, pero si tienes alguna duda, quieres color o buscas
            un estilo distinto, consúltamelo y lo resolvemos sin problema.{' '}
            <strong className="font-semibold text-bone">Siempre te daré mi mejor consejo.</strong>
          </>
        }
      />

      <ol className="shell mt-14 md:mt-20">
        {tattooStyles.map((s, i) => (
          <motion.li
            key={s.key}
            className="grid gap-4 border-t border-line py-8 last:border-b md:grid-cols-12 md:items-start md:gap-10 md:py-10"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.6, ease: EASE, delay: i * 0.05 }}
          >
            <p className="label pt-2 text-gold md:col-span-1">{s.index}</p>
            <div className="md:col-span-5">
              <h3 className="display text-[15vw] md:text-[5.5vw] xl:text-[5rem]">{s.title}</h3>
              <p className="serif mt-1 text-2xl text-gold md:text-3xl">{s.local}</p>
            </div>
            <p className="max-w-lg text-[1.02rem] leading-relaxed text-bone/80 md:col-span-6 md:pt-3">
              {s.text} <strong className="font-semibold text-bone">{s.ideal}</strong>
            </p>
          </motion.li>
        ))}
      </ol>
    </section>
  )
}
