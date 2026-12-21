import type { StyleKey } from './tattooStyles'

export type GalleryItem = {
  id: string
  /** Ruta a la foto real, p. ej. '/images/mandala-hombro-puntillismo-almeria.webp'. Sin ella se muestra un placeholder. */
  src?: string
  alt: string
  title: string
  /** Estilos de la pieza: el primero es el principal (filtros y placeholder). */
  styles: StyleKey[]
  zone?: string
  /**
   * Tono de la FOTO original: 'bn' (blanco y negro) o 'color'. No convertir fotos para cuadrar.
   * La galería separa en dos columnas (B/N a la izquierda, color a la derecha) cuando hay de ambos.
   */
  tone: 'bn' | 'color'
  /** Dimensiones reales de la foto (se recorta a 4:5 en la rejilla y se ve entera en el visor). */
  width: number
  height: number
  seed: number
}

/** Las 8 fotos de la simulación aprobada por Salva: 4 en blanco y negro y 4 en color, sin repetir tatuajes. */
export const gallery: GalleryItem[] = [
  {
    id: '01',
    src: '/images/mandala-hombro-puntillismo-almeria.webp',
    alt: 'Mándala geométrico en puntillismo en el hombro, black and grey, trabajo de Salva Leiva en Almería',
    title: 'Mándala en el hombro',
    styles: ['dotwork', 'geometry'],
    zone: 'Hombro',
    tone: 'bn',
    width: 1200,
    height: 1500,
    seed: 11,
  },
  {
    id: '02',
    src: '/images/escobart-puntillismo-black-and-grey.webp',
    alt: 'Escobart a puntillismo en black and grey',
    title: 'Escobart',
    styles: ['dotwork', 'blackgrey'],
    tone: 'bn',
    width: 1080,
    height: 1350,
    seed: 22,
  },
  {
    id: '03',
    src: '/images/mandalas-hexagonos-cabeza-cuello.webp',
    alt: 'Mándalas y hexágonos tatuados en cabeza y cuello',
    title: 'Cabeza y cuello',
    styles: ['dotwork', 'geometry'],
    zone: 'Cabeza y cuello',
    tone: 'bn',
    width: 1080,
    height: 1350,
    seed: 33,
  },
  {
    id: '04',
    src: '/images/flor-geometrica-puntillismo.webp',
    alt: 'Flor geométrica en puntillismo, diseño personalizado en black and grey',
    title: 'Flor geométrica',
    styles: ['geometry', 'dotwork'],
    tone: 'bn',
    width: 1200,
    height: 1500,
    seed: 44,
  },
  {
    id: '05',
    src: '/images/mandala-hexagonos-pierna-curado.webp',
    alt: 'Tatuaje curado en la pierna, puntillismo y geometría con mándala y hexágonos',
    title: 'Mándala y hexágonos, curado',
    styles: ['geometry', 'dotwork'],
    zone: 'Pierna',
    tone: 'color',
    width: 1142,
    height: 1400,
    seed: 55,
  },
  {
    id: '06',
    src: '/images/retrato-realismo-black-and-grey.webp',
    alt: 'Retrato en black and grey en el pecho, primera sesión',
    title: 'Retrato familiar',
    styles: ['realism', 'blackgrey'],
    zone: 'Pecho',
    tone: 'color',
    width: 756,
    height: 945,
    seed: 66,
  },
  {
    id: '07',
    src: '/images/manga-ojo-proyecto-grande-almeria.webp',
    alt: 'Manga completa con ojo realista y geometría, proyecto grande en Almería',
    title: 'Manga del ojo',
    styles: ['realism', 'geometry'],
    zone: 'Brazo',
    tone: 'color',
    width: 1200,
    height: 1500,
    seed: 77,
  },
  {
    id: '08',
    src: '/images/antebrazo-realismo-geometria.webp',
    alt: 'Antebrazo tatuado con busto clásico, calavera y geometría en black and grey',
    title: 'Pieza en el antebrazo',
    styles: ['realism', 'geometry'],
    zone: 'Antebrazo',
    tone: 'color',
    width: 960,
    height: 1200,
    seed: 88,
  },
]
