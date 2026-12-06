/**
 * Datos del tatuador centralizados. Cambia aquí cualquier dato de contacto
 * y se actualizará en toda la web.
 */
export const tattooArtist = {
  brand: 'Leiva Tattoo Ink',
  name: 'Salva Leiva',
  firstName: 'Salva',
  lastName: 'Leiva',
  role: 'Tattoo Artist',
  city: 'Almería',
  country: 'España',
  location: 'Almería, España',
  instagram: 'leiva_tattooink',
  // PROVISIONAL: número temporal hasta tener el definitivo del estudio (formato internacional).
  whatsapp: '+34695721708',
  email: 'leivatattooink@hotmail.com',
  address: {
    street: 'Ctra. Granada, 44',
    postalCode: '04009',
    city: 'Almería',
  },
  styles: ['Puntillismo', 'Geometría', 'Black & Grey'],
} as const

export const instagramUrl = `https://www.instagram.com/${tattooArtist.instagram}/`

export const emailUrl = `mailto:${tattooArtist.email}`

const fullAddress = `${tattooArtist.address.street}, ${tattooArtist.address.postalCode} ${tattooArtist.address.city}`

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`
