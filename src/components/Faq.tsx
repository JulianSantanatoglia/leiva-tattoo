import { AnimatePresence, motion } from 'motion/react'
import { useId, useState } from 'react'
import { careSteps, faqs } from '../data/content'
import { SectionHeader } from './ui'

const EASE = [0.16, 1, 0.3, 1] as const

/** JSON-LD FAQPage generado de las mismas preguntas que se ven en la página. */
const faqSchema = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
})

function Item({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  const id = useId()
  return (
    <li className="border-b border-line">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-6 py-5 text-left text-lg font-semibold text-bone transition-colors hover:text-gold"
        >
          {q}
          <span
            aria-hidden="true"
            className={`size-2 shrink-0 rotate-45 bg-gold transition-transform duration-300 ${open ? 'scale-150' : ''}`}
          />
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="overflow-hidden"
          >
            <p className="max-w-3xl pb-6 leading-relaxed text-bone/75">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  )
}

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" aria-labelledby="faq-title" className="relative border-t border-line bg-ink py-24 md:py-36">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqSchema }} />
      <SectionHeader
        id="faq-title"
        index="06"
        label="Preguntas frecuentes"
        title="Antes de"
        accent="tatuarte"
        intro="Lo que casi todo el mundo pregunta antes de la primera cita, respondido sin rodeos."
      />

      <ul className="shell mt-12 border-t border-line md:mt-16">
        {faqs.map((f, i) => (
          <Item key={f.q} q={f.q} a={f.a} open={open === i} onToggle={() => setOpen((o) => (o === i ? null : i))} />
        ))}
      </ul>

      <div className="shell mt-16 md:mt-24">
        <div className="rounded-[4px] border border-line bg-coal p-6 md:p-8">
          <h3 className="display text-3xl md:text-4xl">Cuidados tras el tatuaje</h3>
          <p className="mt-3 text-bone/75">
            Sales del estudio protegido con <strong className="text-bone">Derm-X</strong>. El resto depende de ti durante las
            primeras semanas:
          </p>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {careSteps.map((c) => (
              <li key={c.title} className="border-t border-gold/60 pt-4">
                <p className="font-semibold text-bone">{c.title}</p>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-bone/70">{c.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
