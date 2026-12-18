import { motion, useReducedMotion } from 'motion/react'
import { googleProfileUrl, tattooArtist } from '../config/artist'
import { reviews } from '../data/content'
import { SectionHeader } from './ui'

const EASE = [0.16, 1, 0.3, 1] as const

export function Reviews() {
  const reduce = useReducedMotion()

  return (
    <section aria-labelledby="opiniones-title" className="relative border-t border-line bg-ink/85 py-24 md:py-36">
      <SectionHeader
        id="opiniones-title"
        label="Opiniones"
        title="Lo que dicen"
        accent="de mí"
        intro="La valoración de la ficha de Google del estudio, enlazada para que puedas leerla entera."
      />

      <div className="shell mt-12 grid gap-3 sm:grid-cols-2 md:mt-16 md:gap-4 xl:grid-cols-4">
        <a
          href={googleProfileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group rounded-[4px] bg-bone p-6 text-ink transition-colors hover:bg-gold"
        >
          <p className="display text-7xl">{tattooArtist.googleRating}</p>
          <p aria-hidden="true" className="mt-2 tracking-[0.2em] text-[#8a6a2a] group-hover:text-ink">
            ★★★★★
          </p>
          <p className="mt-4 text-[0.95rem] leading-relaxed">
            Valoración en Google de <strong>{tattooArtist.studio}</strong>, el estudio donde trabajo.
          </p>
          <p className="label mt-5">Ver la ficha ↗</p>
        </a>

        {reviews.map((r, i) => (
          <motion.figure
            key={i}
            className={`rounded-[4px] border p-6 ${r.placeholder ? 'border-dashed border-gold/50' : 'border-line'}`}
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.6, ease: EASE, delay: i * 0.08 }}
          >
            <p aria-hidden="true" className="tracking-[0.2em] text-gold">
              ★★★★★
            </p>
            <blockquote className="serif mt-4 text-xl leading-snug text-bone">«{r.text}»</blockquote>
            <figcaption className="label mt-5 text-smoke">
              {r.author}
              {/* Aviso visible mientras no haya reseñas reales: nunca hacerlas pasar por auténticas. */}
              {r.placeholder && <span className="mt-2 block text-gold">Ejemplo · pendiente de reseña real</span>}
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  )
}
