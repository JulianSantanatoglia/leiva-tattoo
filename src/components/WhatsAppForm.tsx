import { AnimatePresence, motion } from 'motion/react'
import { useId, useState, type FormEvent, type ReactNode } from 'react'
import { phoneDisplay } from '../config/artist'
import { consultOptions } from '../data/content'
import { buildConsultationMessage, openWhatsApp, type Consultation } from '../utils/whatsapp'
import { InkButton, Reveal, SectionHeader } from './ui'

const MAX_IDEA = 600

/** Si la zona llega precargada desde el mapa del dolor y no está en la lista, se añade como opción (antes de "Otra"). */
function withValue(options: readonly string[], value?: string): readonly string[] {
  if (!value || options.includes(value)) return options
  const other = options.indexOf('Otra')
  return other === -1 ? [...options, value] : [...options.slice(0, other), value, ...options.slice(other)]
}

function OptionGroup({
  index,
  legend,
  options,
  value,
  onChange,
  invalid,
  errorId,
}: {
  index: string
  legend: string
  options: readonly string[]
  value?: string
  onChange: (v: string) => void
  invalid?: boolean
  errorId?: string
}) {
  const name = useId()
  return (
    <fieldset className="border-t border-line pt-6" aria-describedby={invalid ? errorId : undefined}>
      <legend className="label float-left mb-5 w-full text-smoke">
        <span className="text-gold">{index}</span> — {legend}
      </legend>
      <div className="clear-left flex flex-wrap gap-2">
        {options.map((o) => (
          <label key={o} className="cursor-pointer">
            <input
              type="radio"
              name={name}
              value={o}
              checked={value === o}
              onChange={() => onChange(o)}
              className="peer sr-only"
            />
            <span className="block border border-line px-4 py-3 text-[0.9rem] text-bone/85 transition-colors duration-300 peer-checked:border-bone peer-checked:bg-bone peer-checked:text-ink peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-gold hover:border-gold">
              {o}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

function TextField({
  index,
  label,
  hint,
  children,
  htmlFor,
}: {
  index: string
  label: string
  hint?: string
  htmlFor: string
  children: ReactNode
}) {
  return (
    <div className="border-t border-line pt-6">
      <label htmlFor={htmlFor} className="label flex justify-between gap-4 text-smoke">
        <span>
          <span className="text-gold">{index}</span> — {label}
        </span>
        {hint && <span className="text-iron">{hint}</span>}
      </label>
      {children}
    </div>
  )
}

const inputClass =
  'mt-4 w-full border-b border-line bg-transparent pb-3 text-lg text-bone placeholder:text-iron focus:border-gold focus:outline-none'

export function WhatsAppForm({ initial }: { initial?: Consultation }) {
  const [data, setData] = useState<Consultation>(initial ?? {})
  const [error, setError] = useState(false)
  const errorId = useId()
  const nameId = useId()
  const ideaId = useId()
  const budgetId = useId()
  const dateId = useId()
  const refId = useId()

  const set = <K extends keyof Consultation>(key: K, value: Consultation[K]) => {
    setData((d) => ({ ...d, [key]: value }))
    if (key === 'idea' || key === 'style') setError(false)
  }

  const message = buildConsultationMessage(data)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    // Basta con saber qué busca: un estilo o unas líneas de idea.
    if (!data.style && !data.idea?.trim()) {
      setError(true)
      return
    }
    openWhatsApp(message)
  }

  return (
    <section id="consulta" aria-labelledby="consulta-title" className="relative border-t border-line bg-ink/85 py-24 md:py-36">
      <SectionHeader
        id="consulta-title"
        label="Consulta"
        title="Hagámosla"
        accent="realidad"
        intro="Cuéntame tu idea y te respondo con presupuesto y disponibilidad. El formulario prepara el mensaje de WhatsApp por ti."
      />

      <form onSubmit={submit} noValidate className="shell mt-14 grid gap-14 md:mt-20 md:grid-cols-12 md:gap-10">
        <div className="space-y-10 md:col-span-7">
          <TextField index="A" label="Tu nombre" htmlFor={nameId}>
            <input
              id={nameId}
              type="text"
              autoComplete="given-name"
              value={data.name ?? ''}
              onChange={(e) => set('name', e.target.value)}
              placeholder="¿Cómo te llamas?"
              className={inputClass}
            />
          </TextField>

          <OptionGroup
            index="B"
            legend="Estilo"
            options={consultOptions.style}
            value={data.style}
            onChange={(v) => set('style', v)}
            invalid={error}
            errorId={errorId}
          />

          <TextField index="C" label="Tu idea" hint={`${(data.idea ?? '').length}/${MAX_IDEA}`} htmlFor={ideaId}>
            <textarea
              id={ideaId}
              rows={4}
              maxLength={MAX_IDEA}
              value={data.idea ?? ''}
              onChange={(e) => set('idea', e.target.value)}
              placeholder="Ej.: un mándala con hexágonos que envuelva el hombro, parecido a los de tu galería"
              className={`${inputClass} resize-y leading-relaxed`}
            />
          </TextField>
          <AnimatePresence>
            {error && (
              <motion.p
                id={errorId}
                role="alert"
                className="label -mt-6 text-gold"
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                ↑ Elige un estilo o cuéntame tu idea en unas líneas
              </motion.p>
            )}
          </AnimatePresence>

          <OptionGroup
            index="D"
            legend="Zona"
            options={withValue(consultOptions.zone, initial?.zone)}
            value={data.zone}
            onChange={(v) => set('zone', v)}
          />
          <OptionGroup
            index="E"
            legend="Tamaño aproximado"
            options={consultOptions.size}
            value={data.size}
            onChange={(v) => set('size', v)}
          />

          <div className="grid gap-10 sm:grid-cols-2 sm:gap-6">
            <TextField index="F" label="Presupuesto orientativo" htmlFor={budgetId}>
              <input
                id={budgetId}
                type="text"
                inputMode="text"
                value={data.budget ?? ''}
                onChange={(e) => set('budget', e.target.value)}
                placeholder="Lo que tengas en mente"
                className={inputClass}
              />
            </TextField>
            <TextField index="G" label="Fecha preferida" htmlFor={dateId}>
              <input
                id={dateId}
                type="text"
                value={data.date ?? ''}
                onChange={(e) => set('date', e.target.value)}
                placeholder="Ej.: finales de enero, fines de semana…"
                className={inputClass}
              />
            </TextField>
          </div>

          <div className="border-t border-line pt-6">
            <label htmlFor={refId} className="group flex cursor-pointer items-center gap-4">
              <input
                id={refId}
                type="checkbox"
                checked={Boolean(data.hasReferences)}
                onChange={(e) => set('hasReferences', e.target.checked)}
                className="peer sr-only"
              />
              <span
                aria-hidden="true"
                className="grid size-5 shrink-0 place-items-center border border-smoke transition-colors peer-checked:border-bone peer-checked:bg-bone peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-gold"
              >
                <span className={`size-2 bg-ink ${data.hasReferences ? 'block' : 'hidden'}`} />
              </span>
              <span className="text-bone/85">
                Tengo imágenes de referencia <span className="text-smoke">(te las envío por WhatsApp)</span>
              </span>
            </label>
          </div>
        </div>

        <Reveal className="md:col-span-5">
          <div className="rounded-[4px] border border-[#1f3a2b] bg-[#0f1c15] p-5 md:sticky md:top-24">
            <p className="label text-whatsapp">Así me llegará tu mensaje</p>
            <pre className="mt-4 max-h-[50svh] overflow-auto rounded-lg rounded-tl-none bg-[#1d3a2a] p-4 font-sans text-[0.92rem] leading-relaxed whitespace-pre-wrap text-bone">
              {message}
            </pre>
            <InkButton type="submit" variant="solid" className="mt-6 w-full">
              Enviar por WhatsApp
            </InkButton>
            <p className="label mt-4 text-smoke">Se abrirá WhatsApp · {phoneDisplay}</p>
          </div>
        </Reveal>
      </form>
    </section>
  )
}
