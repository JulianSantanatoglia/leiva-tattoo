export type ProcessStep = {
  index: string
  title: string
  text: string
  note: string
}

export const processSteps: ProcessStep[] = [
  {
    index: '01',
    title: 'Idea',
    text: 'Me cuentas qué quieres, dónde y por qué. Referencias, tamaño, zona. Sin compromiso.',
    note: 'Conversación',
  },
  {
    index: '02',
    title: 'Diseño',
    text: 'Dibujo una pieza solo para ti. La ajustamos juntos hasta que encaje con tu cuerpo y con tu idea.',
    note: 'Boceto a medida',
  },
  {
    index: '03',
    title: 'Sesión',
    text: 'Material estéril, estudio tranquilo y el tiempo que haga falta. Tú te relajas, yo me concentro.',
    note: 'Aguja y pulso',
  },
  {
    index: '04',
    title: 'Resultado',
    text: 'Te llevas la pieza y una guía de cuidados. El seguimiento no termina cuando sales por la puerta.',
    note: 'Cuidado y seguimiento',
  },
]

export type PainZone = {
  id: string
  name: string
  range: [number, number]
  note: string
  tip: string
}

/**
 * Referencia orientativa y subjetiva. No es información médica.
 * Ordenadas de la cabeza a los pies; los `id` coinciden con las regiones de `bodyMap.ts`.
 */
export const painZones: PainZone[] = [
  {
    id: 'cabeza',
    name: 'Cabeza',
    range: [6, 8],
    note: 'Cuero cabelludo pegado al cráneo: la vibración se nota en toda la cabeza. Muy pedida por quien la lleva rapada.',
    tip: 'Consúltame antes cómo venir con el pelo ese día; según la pieza, preparo la zona en el estudio.',
  },
  {
    id: 'cara',
    name: 'Cara',
    range: [7, 9],
    note: 'Piel fina, hueso cerca y muchas terminaciones nerviosas. De las zonas más sensibles y más visibles.',
    tip: 'Es una decisión para pensarla con calma: lo hablamos en persona antes de dibujar nada.',
  },
  {
    id: 'cuello',
    name: 'Cuello',
    range: [6, 8],
    note: 'Piel fina y muchas terminaciones nerviosas. La nuca se lleva mejor que la parte delantera.',
    tip: 'Pide pausas cuando las necesites: en esta zona ayudan mucho.',
  },
  {
    id: 'hombro',
    name: 'Hombro',
    range: [3, 5],
    note: 'Zona agradecida. Se vuelve más intensa cerca de la clavícula.',
    tip: 'Ven con ropa amplia que deje el hombro libre sin rozar.',
  },
  {
    id: 'pecho',
    name: 'Pecho',
    range: [5, 7],
    note: 'El esternón y la zona cercana a la axila suelen notarse bastante.',
    tip: 'Mejor sesiones algo más cortas y pausas cuando las necesites.',
  },
  {
    id: 'costillas',
    name: 'Costillas',
    range: [7, 9],
    note: 'Piel fina sobre hueso y la respiración mueve la zona. Exigente, pero se lleva.',
    tip: 'Respira lento y constante. Ten agua y algo dulce a mano.',
  },
  {
    id: 'abdomen',
    name: 'Abdomen',
    range: [5, 7],
    note: 'Piel blanda que se mueve con la respiración. Más sensible cerca del ombligo.',
    tip: 'Ven con el estómago ligero: ni en ayunas ni recién comido.',
  },
  {
    id: 'cadera',
    name: 'Cadera e ingle',
    range: [6, 8],
    note: 'El hueso de la cadera queda muy cerca de la superficie y la ingle es sensible.',
    tip: 'Trae ropa holgada que no apriete la zona al salir.',
  },
  {
    id: 'espalda',
    name: 'Espalda',
    range: [3, 5],
    note: 'Omóplatos y parte alta, llevaderos. Lo más intenso queda junto a la columna.',
    tip: 'Para piezas grandes, repartir el trabajo en varias sesiones.',
  },
  {
    id: 'columna',
    name: 'Columna',
    range: [6, 8],
    note: 'Hueso justo bajo la piel: la vibración de la máquina se nota a lo largo de la espalda.',
    tip: 'Respira hondo y suelta los hombros. La tensión lo hace más pesado.',
  },
  {
    id: 'gluteo',
    name: 'Glúteo',
    range: [3, 5],
    note: 'Zona acolchada y de las más cómodas, salvo hacia la parte baja.',
    tip: 'Ropa holgada: sentarte justo después puede molestar un poco.',
  },
  {
    id: 'brazo',
    name: 'Brazo',
    range: [3, 4],
    note: 'Músculo y piel firme. Una de las zonas más llevaderas para una primera pieza. La cara interna se nota algo más.',
    tip: 'Duerme bien la noche anterior y come algo antes de venir.',
  },
  {
    id: 'codo',
    name: 'Codo',
    range: [6, 8],
    note: 'Hueso y piel que se estira. Tanto el codo como su cara interna son sensibles.',
    tip: 'Mejor piezas pequeñas o sesiones cortas en esta zona.',
  },
  {
    id: 'antebrazo',
    name: 'Antebrazo',
    range: [3, 5],
    note: 'La cara exterior es suave. La interior, cerca de la muñeca, se nota algo más.',
    tip: 'Hidrata la piel durante la semana previa: se trabaja mejor.',
  },
  {
    id: 'manos',
    name: 'Manos y muñeca',
    range: [7, 9],
    note: 'Huesos, tendones y piel fina. Dedos y muñeca están entre lo más intenso.',
    tip: 'Ten en cuenta que las manos se usan todo el día mientras cura.',
  },
  {
    id: 'muslo',
    name: 'Muslo',
    range: [3, 5],
    note: 'Superficie amplia y acolchada. Ideal para gran formato. La cara interna, más sensible.',
    tip: 'Ropa cómoda que permita dejar la zona accesible.',
  },
  {
    id: 'rodilla',
    name: 'Rodilla',
    range: [7, 9],
    note: 'Rótula delante y corva detrás: dos de los puntos más exigentes de la pierna.',
    tip: 'Mejor sesiones cortas y con la pierna bien apoyada.',
  },
  {
    id: 'espinilla',
    name: 'Espinilla',
    range: [6, 8],
    note: 'Hueso pegado a la piel. Se nota bastante más que el gemelo.',
    tip: 'Evita el alcohol las 24 horas previas a la sesión.',
  },
  {
    id: 'gemelo',
    name: 'Gemelo',
    range: [3, 5],
    note: 'Músculo amplio y firme. Una de las zonas cómodas de la pierna.',
    tip: 'Pantalón corto o muy ancho para dejar la zona libre.',
  },
  {
    id: 'pies',
    name: 'Pies y tobillo',
    range: [7, 9],
    note: 'Hueso, tendones y poca grasa. Exigentes, aunque suelen ser piezas pequeñas.',
    tip: 'Ven con calzado abierto o fácil de quitar.',
  },
]

export const consultOptions = {
  style: ['Puntillismo', 'Geometría', 'Black & Grey', 'Diseño personalizado', 'Otro'],
  zone: ['Brazo', 'Antebrazo', 'Hombro', 'Espalda', 'Pecho', 'Pierna', 'Costillas', 'Otra'],
  size: ['Pequeño', 'Mediano', 'Grande'],
  design: ['Sí', 'No', 'Tengo una idea'],
} as const

/** Pasos del Tattoo Finder: etiqueta en pantalla → valor que se envía en el mensaje. */
export const finderSteps = [
  {
    key: 'style',
    question: '¿Qué estás buscando?',
    options: [
      { label: 'Black & Grey', value: 'Black & Grey' },
      { label: 'Geometría', value: 'Geometría' },
      { label: 'Puntillismo', value: 'Puntillismo' },
      { label: 'Diseño a medida', value: 'Diseño personalizado' },
    ],
  },
  {
    key: 'zone',
    question: '¿Dónde?',
    options: [
      { label: 'Brazo', value: 'Brazo' },
      { label: 'Pierna', value: 'Pierna' },
      { label: 'Espalda', value: 'Espalda' },
      { label: 'Pecho', value: 'Pecho' },
      { label: 'Hombro', value: 'Hombro' },
      { label: 'Otra', value: 'Otra' },
    ],
  },
  {
    key: 'size',
    question: '¿Qué tamaño?',
    options: [
      { label: 'Pequeño', value: 'Pequeño' },
      { label: 'Mediano', value: 'Mediano' },
      { label: 'Grande', value: 'Grande' },
    ],
  },
] as const

export type FinderKey = (typeof finderSteps)[number]['key']
export type FinderSelection = Partial<Record<FinderKey, string>>
