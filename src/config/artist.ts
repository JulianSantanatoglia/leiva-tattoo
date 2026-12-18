/**
 * Datos del tatuador centralizados. Cambia aquí cualquier dato de contacto
 * y se actualizará en toda la web.
 */
export const tattooArtist = {
  brand: 'Leiva Tattoo Ink',
  name: 'Salva Leiva',
  firstName: 'Salva',
  lastName: 'Leiva',
  role: 'Tatuador',
  city: 'Almería',
  country: 'España',
  location: 'Almería, España',
  instagram: 'leiva_tattooink',
  // Número de reservas confirmado por Salva (formato internacional).
  whatsapp: '+34695721708',
  email: 'leivatattooink@hotmail.com',
  studio: '44Needles Tattoo & Gallery',
  address: {
    street: 'Ctra. de Granada, 44',
    postalCode: '04009',
    city: 'Almería',
  },
  styles: ['Puntillismo', 'Geometría', 'Black & Grey', 'Realismo'],
  /** Valoración de la ficha de Google del estudio (dato de Salva). */
  googleRating: '5,0',
  payment: ['Bizum', 'Tarjeta'],
  booking: {
    deposit: '20 €',
    cancelNotice: '48 h',
  },
} as const

export const instagramUrl = `https://www.instagram.com/${tattooArtist.instagram}/`

export const emailUrl = `mailto:${tattooArtist.email}`

export const fullAddress = `${tattooArtist.address.street}, ${tattooArtist.address.postalCode} ${tattooArtist.address.city}`

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`

/**
 * PENDIENTE: sustituir por el enlace exacto de la ficha de Google de 44Needles.
 * Mientras tanto, búsqueda del estudio en Google Maps.
 */
export const googleProfileUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${tattooArtist.studio} ${fullAddress}`)}`

/** Teléfono en formato legible: 695 721 708. */
export const phoneDisplay = tattooArtist.whatsapp.replace(/^\+34/, '').replace(/(\d{3})(\d{3})(\d{3})/, '$1 $2 $3')
