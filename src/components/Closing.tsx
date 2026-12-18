import { type MouseEvent, type ReactNode } from 'react'
import {
  emailUrl,
  fullAddress,
  googleProfileUrl,
  instagramUrl,
  mapsEmbedUrl,
  mapsUrl,
  phoneDisplay,
  tattooArtist,
} from '../config/artist'
import { openCookieBanner, setConsent, useConsent } from '../utils/consent'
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

/** Mapa de Google: solo se carga si se han aceptado sus cookies. */
function StudioMap() {
  const { consent } = useConsent()

  if (consent !== 'granted') {
    return (
      <div className="relative flex min-h-[18rem] flex-1 flex-col items-center justify-center gap-4 bg-ash p-6 text-center">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(var(--color-line)_1px,transparent_1px),linear-gradient(90deg,var(--color-line)_1px,transparent_1px)] bg-[size:44px_44px] opacity-50"
        />
        <span aria-hidden="true" className="relative block size-4 rotate-45 rounded-[3px_50%_50%_50%] bg-gold" />
        <p className="relative max-w-xs text-[0.95rem] leading-relaxed text-bone/80">
          Para ver el mapa aquí, acepta las cookies de Google Maps.
        </p>
        <button type="button" onClick={() => setConsent('granted')} className="ink-btn relative min-h-11 px-5">
          Aceptar y ver el mapa
        </button>
      </div>
    )
  }

  return (
    <div className="relative min-h-[18rem] flex-1 bg-ash">
      <iframe
        title={`Mapa: ${tattooArtist.studio}, ${fullAddress}`}
        src={mapsEmbedUrl}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
        className="absolute inset-0 h-full w-full border-0 [filter:invert(0.9)_hue-rotate(180deg)_saturate(0.8)_contrast(0.95)]"
      />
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
            <div className="flex h-full flex-col overflow-hidden rounded-[4px] border border-line bg-coal">
              {/* Oscurecido con un filtro para encajar con la web; solo se carga con consentimiento. */}
              <StudioMap />
              <div className="border-t border-line p-6">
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
            <button type="button" onClick={openCookieBanner} className="ink-link label text-bone">
              Cookies
            </button>
            <a href="#top" onClick={go('top')} className="ink-link text-bone">
              Volver arriba ↑
            </a>
          </div>
        </div>
        <div className="shell label mt-12 flex flex-wrap justify-between gap-4 border-t border-line pt-6 text-mute">
          <p>
            © {new Date().getFullYear()} {tattooArtist.brand}
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <a href="/aviso-legal.html" className="ink-link hover:text-bone">
                Aviso legal
              </a>
            </li>
            <li>
              <a href="/privacidad.html" className="ink-link hover:text-bone">
                Privacidad
              </a>
            </li>
            <li>
              <a href="/cookies.html" className="ink-link hover:text-bone">
                Política de cookies
              </a>
            </li>
          </ul>
        </div>
      </footer>
    </>
  )
}
