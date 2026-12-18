import type { StyleKey } from './tattooStyles'

export type GalleryItem = {
  id: string
  /** Ruta a la foto real, p. ej. '/images/tattoo-01.webp'. Sin ella se muestra un placeholder. */
  src?: string
  alt: string
  title: string
  /** Estilos de la pieza: el primero es el principal (filtros y placeholder). */
  styles: StyleKey[]
  zone?: string
  /**
   * Tono de la FOTO original: 'bn' (blanco y negro) o 'color'. No convertir fotos para cuadrar.
   * La galería separa en dos columnas solo cuando hay fotos de ambos tonos.
   */
  tone: 'bn' | 'color'
  /** Dimensiones reales de la foto (se recorta a 4:5 en la rejilla y se ve entera en el visor). */
  width: number
  height: number
  seed: number
}

/**
 * PENDIENTE (Salva): enviar las 8 fotos definitivas, 4 en blanco y negro y 4 en color,
 * sin repetir tatuajes. Las 7 actuales son fotos a color.
 */
export const gallery: GalleryItem[] = [
  {
    id: '01',
    src: '/images/tattoo-04.webp',
    alt: 'Mándala geométrico en puntillismo en el hombro, black and grey, trabajo de Salva Leiva en Almería',
    title: 'Mándala en el hombro',
    styles: ['dotwork', 'geometry'],
    zone: 'Hombro',
    tone: 'color',
    width: 1152,
    height: 1522,
    seed: 11,
  },
  {
    id: '02',
    src: '/images/tattoo-05.webp',
    alt: 'Escobart a puntillismo en black and grey',
    title: 'Escobart',
    styles: ['dotwork', 'blackgrey'],
    zone: 'Pierna',
    tone: 'color',
    width: 1017,
    height: 1181,
    seed: 44,
  },
  {
    id: '03',
    src: '/images/tattoo-01.webp',
    alt: 'Mándalas y hexágonos tatuados en cabeza y cuello',
    title: 'Loto y colmena',
    styles: ['blackgrey', 'geometry'],
    zone: 'Cabeza y cuello',
    tone: 'color',
    width: 1256,
    height: 1370,
    seed: 33,
  },
  {
    id: '04',
    src: '/images/tattoo-02.webp',
    alt: 'Mándala en puntillismo sobre la rodilla con hexágono geométrico, trabajo en Almería',
    title: 'Mándala en la rodilla',
    styles: ['dotwork', 'geometry'],
    zone: 'Rodilla',
    tone: 'color',
    width: 859,
    height: 1600,
    seed: 22,
  },
  {
    id: '05',
    src: '/images/tattoo-03.webp',
    alt: 'Tatuaje curado en la pierna, puntillismo y geometría con flor de la vida',
    title: 'Flor de la vida, curado',
    styles: ['geometry', 'dotwork'],
    zone: 'Pierna',
    tone: 'color',
    width: 1031,
    height: 1600,
    seed: 55,
  },
  {
    id: '06',
    src: '/images/tattoo-06.webp',
    alt: 'Mándala radial en puntillismo sobre el hombro con hexágonos',
    title: 'Radial',
    styles: ['dotwork', 'geometry'],
    zone: 'Hombro',
    tone: 'color',
    width: 1296,
    height: 1503,
    seed: 66,
  },
  {
    id: '07',
    src: '/images/tattoo-07.webp',
    alt: 'Flor geométrica en puntillismo, diseño personalizado en black and grey',
    title: 'Flor de puntos',
    styles: ['dotwork'],
    tone: 'color',
    width: 1320,
    height: 1496,
    seed: 77,
  },
]
