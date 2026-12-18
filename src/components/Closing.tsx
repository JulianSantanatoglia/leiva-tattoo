import { type MouseEvent, type ReactNode } from 'react'
import {
  emailUrl,
  fullAddress,
  googleProfileUrl,
  instagramUrl,
  mapsUrl,
  phoneDisplay,
  tattooArtist,
} from '../config/artist'
import { scrollToId } from '../utils/scroll'
import { whatsappUrl } from '../utils/whatsapp'
import { navLinks } from '../data/navigation'
import { Logo } from './Navbar'
import { InkLink, Reveal, SectionHeader } from './ui'

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-6 border-b border-line py-4">
      <dt className="label text-smoke">{label}</dt>
      <dd className="text-right font-semibold text-bone">{children}</dd>
    </div>
  )
}

export function Contact() {
  const go = (id: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    scrollToId(id)
  }

  return (
    <>
      <section id="contacto" aria-labelledby="contacto-title" className="relative border-t border-line bg-ink py-24 md:py-36">
        <SectionHeader id="contacto-title" index="07" label="Contacto" title="Dónde" accent="encontrarme" />

        <div className="shell mt-12 grid gap-10 md:mt-16 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-7">
            <p className="display text-[12vw] leading-[0.95] md:text-[5vw] xl:text-[4.5rem]">
              44Needles
              <br />
              Tattoo &amp; Gallery
            </p>
            <address className="mt-4 text-bone/80 not-italic">
              {fullAddress}
              <br />
              {tattooArtist.name} · {tattooArtist.brand} · solo con cita previa
            </address>

            <dl className="mt-8 border-t border-line">
              <Row label="WhatsApp">
                <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="ink-link">
                  {phoneDisplay}
                </a>
              </Row>
              <Row label="Instagram">
                <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="ink-link">
                  @{tattooArtist.instagram}
                </a>
              </Row>
              <Row label="Horario">Solo con cita previa</Row>
              <Row label="Email">
                <a href={emailUrl} className="ink-link break-all">
                  {tattooArtist.email}
                </a>
              </Row>
              <Row label="Google">
                <a href={googleProfileUrl} target="_blank" rel="noopener noreferrer" className="ink-link">
                  <span aria-hidden="true" className="text-gold">
                    ★★★★★
                  </span>{' '}
                  {tattooArtist.googleRating} · 44Needles
                </a>
              </Row>
              <Row label="Pago">{tattooArtist.payment.join(' · ')}</Row>
            </dl>
          </div>

          <Reveal className="md:col-span-5" y={16}>
            {/* Tarjeta de mapa sin iframe de Google (evita cookies de terceros); el botón abre la ruta. */}
            <div className="relative flex h-full min-h-[22rem] flex-col justify-end overflow-hidden rounded-[4px] border border-line bg-coal p-6">
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(var(--color-line)_1px,transparent_1px),linear-gradient(90deg,var(--color-line)_1px,transparent_1px)] bg-[size:44px_44px] opacity-60"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(201,164,92,0.14),transparent_55%)]" />
              <span aria-hidden="true" className="absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2">
                <span className="absolute inset-0 -m-3 animate-ping rounded-full bg-gold/30" />
                <span className="relative block size-4 rotate-45 rounded-[3px_50%_50%_50%] bg-gold" />
              </span>
              <div className="relative">
                <p className="text-lg font-semibold text-bone">{tattooArtist.studio}</p>
                <p className="mt-1 text-bone/70">{fullAddress}</p>
                <InkLink href={mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-5 w-full">
                  Cómo llegar ↗
                </InkLink>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Margen inferior extra en móvil para que el botón flotante de WhatsApp no tape el pie. */}
      <footer className="relative border-t border-line bg-ink pt-14 pb-28 md:pb-14">
        <div className="shell grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Logo className="text-3xl" />
            <p className="mt-4 text-sm leading-relaxed text-smoke">
              {tattooArtist.name} · {tattooArtist.role} en {tattooArtist.city}
              <br />
              {tattooArtist.studio}
              <br />
              {fullAddress}
              <br />
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="ink-link text-bone">
                {phoneDisplay}
              </a>
            </p>
          </div>
          <nav aria-label="Secciones" className="md:col-span-4">
            <ul className="label grid grid-cols-2 gap-y-3 text-smoke">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} onClick={go(l.id)} className="ink-link hover:text-bone">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="label flex flex-col gap-3 text-smoke md:col-span-4 md:items-end">
            <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="ink-link text-bone">
              Instagram
            </a>
            <a href={emailUrl} className="ink-link text-bone">
              Email
            </a>
            <a href="#top" onClick={go('top')} className="ink-link text-bone">
              Volver arriba ↑
            </a>
          </div>
        </div>
        <div className="shell label mt-12 flex flex-wrap justify-between gap-4 border-t border-line pt-6 text-mute">
          <p>
            © {new Date().getFullYear()} {tattooArtist.brand}
          </p>
          <p>Puntillismo · Geometría · Black &amp; Grey · Realismo</p>
        </div>
      </footer>
    </>
  )
}
