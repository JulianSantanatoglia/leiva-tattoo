import { tattooArtist } from '../config/artist'

export type Consultation = {
  name?: string
  style?: string
  zone?: string
  size?: string
  design?: string
  idea?: string
  budget?: string
  date?: string
  hasReferences?: boolean
}

export function whatsappUrl(message?: string): string {
  const phone = tattooArtist.whatsapp.replace(/\D/g, '')
  const base = `https://wa.me/${phone}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

export function buildConsultationMessage(c: Consultation): string {
  const name = c.name?.trim()
  const lines = [
    `Hola ${tattooArtist.firstName}${name ? `, soy ${name}` : ''}. Me gustaría consultarte una idea de tatuaje.`,
    '',
  ]

  if (c.style) lines.push(`Estilo: ${c.style}`)
  if (c.zone) lines.push(`Zona: ${c.zone}`)
  if (c.size) lines.push(`Tamaño: ${c.size}`)
  if (c.design) lines.push(`¿Tengo diseño?: ${c.design}`)
  const budget = c.budget?.trim()
  if (budget) lines.push(`Presupuesto orientativo: ${budget}`)
  const date = c.date?.trim()
  if (date) lines.push(`Fecha preferida: ${date}`)

  const idea = c.idea?.trim()
  if (idea) lines.push('', 'Mi idea:', idea)
  if (c.hasReferences) lines.push('', 'Tengo imágenes de referencia, te las envío por aquí.')

  lines.push('', '¿Qué disponibilidad tienes?')
  return lines.join('\n')
}

export function openWhatsApp(message?: string): void {
  window.open(whatsappUrl(message), '_blank', 'noopener,noreferrer')
}
