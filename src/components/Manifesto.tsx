import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { useRef, type MouseEvent } from 'react'
import { promises } from '../data/content'
import { scrollToId } from '../utils/scroll'
import { InkLink, Lines, Reveal, SectionLabel } from './ui'

// Las palabras entre *asteriscos* se componen en serif itálica.
const MANIFESTO =
  'Coloco cada punto *a mano.* Mido cada línea antes de tocar la piel. Sin catálogos ni atajos: dibujo cada pieza para *una persona,* una zona y una historia concretas.'

type Token = { text: string; italic: boolean }

const TOKENS: Token[] = (() => {
  let italic = false
  return MANIFESTO.split(' ').map((raw) => {
    if (raw.startsWith('*')) italic = true
    const token = { text: raw.replace(/\*/g, ''), italic }
    if (raw.endsWith('*')) italic = false
    return token
  })
})()

function Word({ token, progress, range }: { token: Token; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.16, 1])
  return (
    <motion.span style={{ opacity }} className={token.italic ? 'serif text-gold' : undefined}>
      {token.text}{' '}
    </motion.span>
  )
}

/** Palabras de la banda giratoria: rellenas y en contorno, alternadas. */
const BAND = ['Black & Grey', 'Realismo', 'Mándalas', 'Puntillismo', 'Geometría']

/** Banda bajo la portada: gira sola sin parar; el scroll le suma un leve empuje. */
export function StylesBand() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const drift = useTransform(scrollYProgress, [0, 1], ['2%', '-12%'])

  return (
    <div ref={ref} className="relative overflow-hidden border-y border-line bg-ink py-5 md:py-7">
      <p className="sr-only">Especialidades: black &amp; grey, realismo, mándalas, puntillismo y geometría.</p>
      <motion.div aria-hidden="true" style={reduce ? undefined : { x: drift }} className="display text-[13vw] leading-none md:text-[6.5vw]">
        {/* Dos copias idénticas: la animación desplaza -50% y el bucle no se nota. */}
        <div className="marquee flex w-max whitespace-nowrap">
          {[0, 1].map((copy) => (
            <span key={copy} className="flex">
              {[...BAND, ...BAND].map((t, i) => (
                <span key={i} className="flex items-center gap-[0.45em] pr-[0.45em]">
                  <span className={i % 2 ? 'text-transparent [-webkit-text-stroke:1px_var(--color-smoke)]' : undefined}>{t}</span>
                  <span className="inline-block size-[0.16em] rotate-45 bg-gold" />
                </span>
              ))}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

export function Manifesto() {
  const ref = useRef<HTMLParagraphElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.5'] })

  return (
    <section aria-labelledby="manifesto-title" className="relative bg-ink/70 py-28 md:py-44">
      <div className="shell grid gap-12 md:grid-cols-12">
        <div className="md:col-span-3">
          <SectionLabel>Manifiesto</SectionLabel>
          <h2 id="manifesto-title" className="sr-only">
            Manifiesto
          </h2>
        </div>

        <p
          ref={ref}
          className="text-[8.4vw] leading-[1.08] font-[450] tracking-[-0.02em] [font-stretch:88%] md:col-span-9 md:text-[4.3vw] xl:text-[3.9rem]"
        >
          {reduce
            ? MANIFESTO.replace(/\*/g, '')
            : TOKENS.map((t, i) => (
                <Word key={i} token={t} progress={scrollYProgress} range={[i / TOKENS.length, (i + 1) / TOKENS.length]} />
              ))}
        </p>

        {/* Separadores de 1px con el truco gap + fondo de línea. */}
        <ul className="grid gap-px border border-line bg-line sm:grid-cols-2 md:col-span-12 lg:grid-cols-4">
          {promises.map((p, i) => (
            <motion.li
              key={p.title}
              className="bg-coal p-6"
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: i * 0.08 }}
            >
              <h3 className="display text-2xl">{p.title}</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-bone/80">{p.text}</p>
            </motion.li>
          ))}
        </ul>

      </div>

      <Artist />
    </section>
  )
}

/** Presentación de Salva: foto en el estudio + texto breve. */
function Artist() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-7%', '7%'])

  const toWork = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    scrollToId('trabajos')
  }

  return (
    <div className="shell mt-24 grid gap-12 md:mt-40 md:grid-cols-12 md:items-end md:gap-10">
      <motion.figure
        ref={ref}
        className="md:col-span-5 md:col-start-2"
        initial={reduce ? false : 'hidden'}
        whileInView="shown"
        viewport={{ once: true, amount: 0.2 }}
      >
        <motion.div
          className="relative aspect-[4/5] overflow-hidden bg-coal"
          variants={{
            hidden: { clipPath: 'inset(100% 0 0 0)' },
            shown: { clipPath: 'inset(0% 0 0 0)', transition: { duration: 1.4, ease: [0.16, 1, 0.3, 1] } },
          }}
        >
          <motion.img
            src="/images/salva.webp"
            alt="Salva Leiva tatuando a un cliente en su estudio de Almería"
            width={1204}
            height={1600}
            loading="lazy"
            decoding="async"
            style={reduce ? undefined : { y, scale: 1.14 }}
            className="h-full w-full object-cover grayscale contrast-[1.08]"
          />
        </motion.div>
        <figcaption className="label mt-3 flex justify-between text-smoke">
          <span className="text-bone">Salva Leiva</span>
          <span>En el estudio · Almería</span>
        </figcaption>
      </motion.figure>

      <div className="md:col-span-5 md:col-start-8 md:pb-12">
        <p className="label text-smoke">Sobre mí</p>
        <h3 className="display mt-4 text-[20vw] md:text-[7vw] xl:text-[7rem]">
          <Lines lines={['Salva', 'Leiva']} from="right" />
        </h3>
        <p className="serif mt-4 text-2xl text-gold md:text-3xl">Tatuador en Almería</p>
        <Reveal>
          <p className="mt-8 max-w-md text-[1.02rem] leading-relaxed text-bone/85">
            Trabajo la tinta negra en cuatro lenguajes: puntillismo, geometría, black &amp; grey y realismo. Mándalas,
            patrones, retratos y sombras que construyo con paciencia, pensados para acompañar la forma del cuerpo.
          </p>
          <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-smoke">
            Trabajo con cita previa y en sesiones sin prisas, porque una pieza bien hecha necesita su tiempo.
          </p>
          <InkLink href="#trabajos" onClick={toWork} className="mt-10">
            Ver mi trabajo
          </InkLink>
        </Reveal>
      </div>
    </div>
  )
}
