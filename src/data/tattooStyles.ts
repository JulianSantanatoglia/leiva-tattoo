export type StyleKey = 'dotwork' | 'geometry' | 'blackgrey' | 'realism'

export type TattooStyle = {
  key: StyleKey
  index: string
  title: string
  local: string
  text: string
  /** Para qué piezas encaja mejor (va resaltado). */
  ideal: string
}

export const tattooStyles: TattooStyle[] = [
  {
    key: 'dotwork',
    index: '01',
    title: 'Puntillismo',
    local: 'punto a punto',
    text: 'Construyo las sombras punto a punto. Texturas suaves y profundas que envejecen bien en la piel.',
    ideal: 'Ideal para mándalas, patrones y sombreados delicados.',
  },
  {
    key: 'geometry',
    index: '02',
    title: 'Geometría',
    local: 'línea y proporción',
    text: 'Simetría, proporción y línea limpia. Mido cada diseño para que siga la forma del cuerpo.',
    ideal: 'Ideal para hexágonos, flores de la vida y piezas que envuelven la zona.',
  },
  {
    key: 'blackgrey',
    index: '03',
    title: 'Black & Grey',
    local: 'negro y grises',
    text: 'Diluyo la tinta negra y la trabajo por capas. Volumen, luz y contraste sin necesidad de un solo color.',
    ideal: 'Ideal para piezas con profundidad y sombras suaves.',
  },
  {
    key: 'realism',
    index: '04',
    title: 'Realismo',
    local: 'fiel a la referencia',
    text: 'Retratos y figuras que respetan cada detalle de la foto de partida, construidos con grises y contraste.',
    ideal: 'Ideal para retratos y recuerdos con historia.',
  },
]

export const styleName: Record<StyleKey, string> = {
  dotwork: 'Puntillismo',
  geometry: 'Geometría',
  blackgrey: 'Black & Grey',
  realism: 'Realismo',
}
