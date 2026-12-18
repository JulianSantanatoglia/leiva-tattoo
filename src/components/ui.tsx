import { motion } from 'motion/react'
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'

const EASE = [0.16, 1, 0.3, 1] as const

type Variant = 'line' | 'solid'

function Inner({ children }: { children: ReactNode }) {
  return (
    <>
      <span aria-hidden="true" className="bracket bracket-l">
        [
      </span>
      <span>{children}</span>
      <span aria-hidden="true" className="bracket bracket-r">
        ]
      </span>
    </>
  )
}

export function InkLink({
  variant = 'line',
  className = '',
  children,
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: Variant }) {
  return (
    <a className={`ink-btn ${variant === 'solid' ? 'ink-btn--solid' : ''} ${className}`} {...rest}>
      <Inner>{children}</Inner>
    </a>
  )
}

export function InkButton({
  variant = 'line',
  className = '',
  children,
  type = 'button',
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return (
    <button type={type} className={`ink-btn ${variant === 'solid' ? 'ink-btn--solid' : ''} ${className}`} {...rest}>
      <Inner>{children}</Inner>
    </button>
  )
}

/** Marcador editorial de sección: "(03) — Work" con una línea que se dibuja. */
export function SectionLabel({ index, children, className = '' }: { index?: string; children: ReactNode; className?: string }) {
  return (
    <motion.div
      className={`label flex items-center gap-4 text-smoke ${className}`}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.5 }}
    >
      {index && <span className="text-gold">({index})</span>}
      <motion.span
        aria-hidden="true"
        className="h-px w-12 origin-left bg-gold/60"
        variants={{ hidden: { scaleX: 0 }, shown: { scaleX: 1, transition: { duration: 1.2, ease: EASE } } }}
      />
      <span>{children}</span>
    </motion.div>
  )
}

/** Aparición suave al entrar en pantalla. */
export function Reveal({
  children,
  className = '',
  delay = 0,
  y = 28,
}: {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-12% 0px' }}
      transition={{ duration: 1.1, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  )
}

/**
 * Líneas de titular que suben desde una máscara, una tras otra.
 * El disparador (whileInView) va en el contenedor, que siempre es visible: si se pusiera en cada
 * línea, el texto empezaría recortado por la máscara, el navegador nunca lo vería "en pantalla"
 * y el titular se quedaría escondido.
 */
export function Lines({
  lines,
  className = '',
  lineClassName = '',
  delay = 0,
  from = 'bottom',
  animateOnMount = false,
}: {
  lines: ReactNode[]
  className?: string
  lineClassName?: string
  delay?: number
  from?: 'bottom' | 'left' | 'right'
  animateOnMount?: boolean
}) {
  const hidden = from === 'bottom' ? { y: '105%' } : { x: from === 'left' ? '-40%' : '40%', opacity: 0 }
  const shown = from === 'bottom' ? { y: '0%' } : { x: '0%', opacity: 1 }
  const trigger = animateOnMount
    ? { animate: 'shown' }
    : { whileInView: 'shown', viewport: { once: true, amount: 0.1 } }

  return (
    <motion.span className={`block ${className}`} initial="hidden" {...trigger}>
      {lines.map((line, i) => (
        <span key={i} className={`-mt-[0.16em] block overflow-hidden pt-[0.16em] pb-[0.06em] ${lineClassName}`}>
          <motion.span
            className="block will-change-transform"
            variants={{
              hidden,
              shown: { ...shown, transition: { duration: 1.25, ease: EASE, delay: delay + i * 0.12 } },
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </motion.span>
  )
}

/**
 * Encabezado de sección común: «(02) — Estilos», titular en Anton con remate en serif dorada
 * y una entradilla opcional a la derecha. Mismo patrón que `Lines`: el h2 dispara y los hijos heredan.
 */
export function SectionHeader({
  id,
  index,
  label,
  title,
  accent,
  intro,
}: {
  id: string
  index?: string
  label: string
  title: string
  accent?: string
  intro?: ReactNode
}) {
  return (
    <div className="shell grid gap-8 md:grid-cols-12 md:items-end">
      <div className="md:col-span-7">
        <SectionLabel index={index}>{label}</SectionLabel>
        <motion.h2
          id={id}
          className="mt-6 flex flex-wrap items-baseline gap-x-[0.3em]"
          initial="hidden"
          whileInView="shown"
          viewport={{ once: true, amount: 0.1 }}
        >
          <span className="display -mt-[0.16em] block overflow-hidden pt-[0.16em] pb-[0.04em] text-[16vw] text-bone md:text-[7.5vw] xl:text-[7rem]">
            <motion.span
              className="block"
              variants={{ hidden: { y: '105%' }, shown: { y: '0%', transition: { duration: 1.1, ease: EASE } } }}
            >
              {title}
            </motion.span>
          </span>
          {accent && (
            <motion.span
              className="serif text-[11vw] leading-none text-gold md:text-[5vw] xl:text-[4.6rem]"
              variants={{
                hidden: { opacity: 0, y: 16 },
                shown: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE, delay: 0.25 } },
              }}
            >
              {accent}
            </motion.span>
          )}
        </motion.h2>
      </div>
      {intro && (
        <Reveal className="md:col-span-5 md:pb-3" y={16}>
          <p className="max-w-md text-[1rem] leading-relaxed text-bone/80 md:ml-auto">{intro}</p>
        </Reveal>
      )}
    </div>
  )
}
