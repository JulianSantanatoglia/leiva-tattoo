import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { googleProfileUrl, instagramUrl, tattooArtist } from '../config/artist'
import { whatsappUrl } from '../utils/whatsapp'
import { InkLink, Lines } from './ui'

const EASE = [0.16, 1, 0.3, 1] as const

/**
 * PENDIENTE (Salva): foto de la manga con el ojo en el pliegue del brazo, centrada en el ojo.
 * Mientras tanto, una pieza real del portfolio.
 */
const HERO_IMAGE = { src: '/images/tattoo-02.webp', width: 859, height: 1600, position: '50% 30%' }

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const nameY = useTransform(scrollYProgress, [0, 1], ['0%', '-18%'])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0])
  const photoScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.14])

  const fadeIn = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1.2, ease: EASE, delay },
  })

  return (
    <section id="top" ref={ref} className="relative isolate flex min-h-svh flex-col justify-between overflow-hidden pt-24 pb-8">
      {/* Foto de fondo oscurecida con degradados laterales (sin viñeta circular). */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,#1a1a1c,#0b0b0c)]">
        <motion.img
          src={HERO_IMAGE.src}
          alt=""
          width={HERO_IMAGE.width}
          height={HERO_IMAGE.height}
          fetchPriority="high"
          decoding="async"
          style={{ objectPosition: HERO_IMAGE.position, ...(reduce ? {} : { scale: photoScale }) }}
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 0.45 }}
          transition={{ duration: 1.6, ease: EASE }}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#0b0b0c_0%,rgba(11,11,12,0.6)_38%,rgba(11,11,12,0.5)_62%,#0b0b0c_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,11,12,0.7)_0%,transparent_22%,transparent_60%,#0b0b0c_100%)]" />
      </div>

      <motion.div {...fadeIn(0.9)} className="shell label flex justify-between gap-6 text-smoke">
        <p>
          Tatuador
          <br />
          Almería / España
        </p>
        <p className="text-right">
          Puntillismo · Geometría
          <br />
          Black &amp; Grey · Realismo
        </p>
      </motion.div>

      <motion.div style={reduce ? undefined : { y: nameY, opacity: fade }} className="shell">
        <h1 className="display text-[30vw] leading-[0.86] [text-shadow:0_4px_40px_rgba(0,0,0,0.55)] md:text-[17vw] xl:text-[15rem]">
          <Lines
            animateOnMount
            delay={0.25}
            lines={[
              <span key="a">{tattooArtist.firstName}</span>,
              <span key="b" className="block pl-[0.18em]">
                {tattooArtist.lastName}
              </span>,
            ]}
          />
          <span className="sr-only"> — Tatuador en Almería</span>
        </h1>
      </motion.div>

      <motion.div {...fadeIn(1.2)} className="shell">
        <p className="max-w-md text-[1.02rem] leading-relaxed text-bone/85">
          <strong className="font-semibold text-bone">Tatuador en Almería.</strong> Hago tatuajes a medida en
          puntillismo, geometría, black &amp; grey y realismo. Dibujo cada pieza para una sola piel.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <InkLink href={whatsappUrl()} target="_blank" rel="noopener noreferrer" variant="solid">
            Pide cita
          </InkLink>
          <InkLink href={instagramUrl} target="_blank" rel="noopener noreferrer">
            Ver trabajos
          </InkLink>
          <a
            href={googleProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-12 items-center gap-2 rounded-full border border-line bg-ink/60 px-4 text-sm text-bone/90 transition-colors hover:border-gold"
          >
            <span aria-hidden="true" className="tracking-[0.15em] text-gold">
              ★★★★★
            </span>
            <span>
              <strong className="font-semibold text-bone">{tattooArtist.googleRating}</strong> en Google ·{' '}
              {tattooArtist.studio.split(' ')[0]}
            </span>
          </a>
        </div>
        <p className="mt-6 text-sm text-smoke">
          Trabajo con <strong className="font-semibold text-bone">cita previa</strong> en{' '}
          <strong className="font-semibold text-bone">{tattooArtist.studio}</strong>, {tattooArtist.address.street},{' '}
          {tattooArtist.address.city}.
        </p>
      </motion.div>
    </section>
  )
}
