import { motion, useReducedMotion } from 'motion/react'
import { tattooArtist } from '../config/artist'
import { bookingSteps } from '../data/content'
import { whatsappUrl } from '../utils/whatsapp'
import { InkLink, Reveal, SectionHeader } from './ui'

const EASE = [0.16, 1, 0.3, 1] as const

const cards = [
  {
    label: 'Seña de reserva',
    value: tattooArtist.booking.deposit,
    text: `La cita se confirma con una seña de ${tattooArtist.booking.deposit} que se descuenta del precio final el día de la sesión.`,
  },
  {
    label: 'Cancelación',
    value: tattooArtist.booking.cancelNotice,
    text: `Si necesitas cambiar tu cita, avísame con al menos ${tattooArtist.booking.cancelNotice.replace(' h', ' horas')} y movemos la seña a la nueva fecha. Sin aviso, la seña se pierde.`,
  },
  {
    label: 'Agenda',
    value: 'Cita previa',
    text: 'Trabajo solo con cita previa. Escríbeme y te digo los próximos huecos libres.',
  },
  {
    label: 'Pago',
    value: 'Efectivo, Bizum o tarjeta',
    text: 'Puedes pagar en efectivo, con Bizum o con tarjeta, como te venga mejor.',
  },
]

export function Booking() {
  const reduce = useReducedMotion()

  return (
    <section id="reserva" aria-labelledby="reserva-title" className="relative border-t border-line bg-ink py-24 md:py-36">
      <SectionHeader
        id="reserva-title"
        index="05"
        label="Presupuesto y reserva"
        title="Tu presupuesto,"
        accent="hablamos"
        intro="No trabajo con una tarifa cerrada: cada pieza se presupuesta según tamaño, zona y detalle. Cuéntame tu idea y diseño la pieza a tu medida."
      />

      <ul className="shell mt-12 grid gap-3 sm:grid-cols-2 md:mt-16 md:gap-4 lg:grid-cols-4">
        {cards.map((c, i) => (
          <motion.li
            key={c.label}
            className="rounded-[4px] border border-line bg-coal p-6"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.6, ease: EASE, delay: i * 0.08 }}
          >
            <p className="label text-gold">{c.label}</p>
            <p className="display mt-4 text-[2rem] leading-none">{c.value}</p>
            <p className="mt-4 text-[0.95rem] leading-relaxed text-bone/75">{c.text}</p>
          </motion.li>
        ))}
      </ul>

      <div className="shell mt-16 grid gap-10 md:mt-20 md:grid-cols-12">
        <div className="md:col-span-7">
          <h3 className="display text-4xl md:text-5xl">Cómo reservar</h3>
          <ol className="mt-6">
            {bookingSteps.map((s, i) => (
              <li key={s.title} className="flex gap-6 border-t border-line py-5 last:border-b">
                <span className="label pt-1 text-gold">0{i + 1}</span>
                <p className="leading-relaxed text-bone/80">
                  <strong className="font-semibold text-bone">{s.title}</strong> {s.text}
                </p>
              </li>
            ))}
          </ol>
          <InkLink href={whatsappUrl()} target="_blank" rel="noopener noreferrer" variant="solid" className="mt-8">
            Reservar por WhatsApp
          </InkLink>
        </div>
        <Reveal className="md:col-span-5" y={16}>
          <div className="rounded-[4px] border border-line bg-coal p-6 md:p-8">
            <h3 className="text-lg font-semibold text-bone">¿Por qué no hay un precio único?</h3>
            <p className="mt-4 leading-relaxed text-bone/75">
              Un mándala de 8 cm en el antebrazo no lleva el mismo trabajo que uno de 20 cm en la espalda. El puntillismo se
              construye punto a punto, así que el detalle manda. Por eso prefiero que me cuentes tu idea y me indiques un
              presupuesto orientativo: con eso te propongo la pieza que mejor encaja.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
