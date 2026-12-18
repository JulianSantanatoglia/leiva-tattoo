/* ---------- Manifiesto: lo que me define en cuatro tarjetas ---------- */

export const promises = [
  { title: 'A medida', text: 'Diseño único para ti, no se repite en otra piel.' },
  { title: 'Cita previa', text: 'Sesiones sin prisas, con el tiempo que pide la pieza.' },
  { title: 'Material estéril', text: 'Agujas y material de un solo uso, abierto delante de ti.' },
  { title: 'Protegido con Derm-X', text: 'Film protector para que el curado empiece bien desde el primer día.' },
]

/* ---------- Proceso ---------- */

export type ProcessStep = {
  index: string
  title: string
  text: string
}

export const processSteps: ProcessStep[] = [
  {
    index: '01',
    title: 'Consulta',
    text: 'Me cuentas tu idea por WhatsApp: qué quieres, en qué zona y tamaño aproximado. Si tienes referencias, mándamelas.',
  },
  {
    index: '02',
    title: 'Diseño a medida',
    text: 'Dibujo la pieza para tu zona y tu historia. La revisamos juntos antes de la sesión; no tatúo diseños de catálogo.',
  },
  {
    index: '03',
    title: 'La sesión',
    text: 'En 44Needles, con cita previa y sin prisas. Material estéril de un solo uso, abierto delante de ti.',
  },
  {
    index: '04',
    title: 'El curado',
    text: 'Sales protegido con Derm-X y con las pautas de cuidado claras. Si tienes dudas durante el curado, me escribes.',
  },
]

/* ---------- Mapa de dolor ---------- */

export type PainZone = {
  id: string
  name: string
  range: [number, number]
  note: string
  tip: string
}

/**
 * Referencia orientativa y subjetiva (escala 1–10, contrastada con mapas de otros tatuadores).
 * Ordenadas de la cabeza a los pies; los `id` coinciden con las regiones de `bodyMap.ts`.
 */
export const painZones: PainZone[] = [
  {
    id: 'cabeza',
    name: 'Cabeza',
    range: [8, 10],
    note: 'Cuero cabelludo pegado al cráneo: la vibración se nota en toda la cabeza. Muy pedida por quien la lleva rapada.',
    tip: 'Consúltame antes cómo venir con el pelo ese día; según la pieza, preparo la zona en el estudio.',
  },
  {
    id: 'cara',
    name: 'Cara',
    range: [8, 10],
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
    range: [2, 4],
    note: 'Zona agradecida. Se vuelve más intensa cerca de la clavícula.',
    tip: 'Ven con ropa amplia que deje el hombro libre sin rozar.',
  },
  {
    id: 'pecho',
    name: 'Pecho',
    range: [5, 7],
    note: 'El pectoral se lleva bien; hacia el centro y la axila se nota bastante más.',
    tip: 'Mejor sesiones algo más cortas y pausas cuando las necesites.',
  },
  {
    id: 'esternon',
    name: 'Esternón',
    range: [8, 10],
    note: 'Hueso justo bajo la piel: la vibración se nota en todo el pecho.',
    tip: 'Respira despacio y pide pausas: es mejor parar un momento que tensarse.',
  },
  {
    id: 'axila',
    name: 'Axila',
    range: [9, 10],
    note: 'Piel muy fina y muchos nervios justo debajo. Para mucha gente, la zona más intensa del cuerpo.',
    tip: 'Sesiones cortas y el brazo bien apoyado. Ven sin desodorante ese día.',
  },
  {
    id: 'costillas',
    name: 'Costillas',
    range: [8, 10],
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
    name: 'Cadera',
    range: [6, 8],
    note: 'El hueso de la cadera queda muy cerca de la superficie y se nota.',
    tip: 'Trae ropa holgada que no apriete la zona al salir.',
  },
  {
    id: 'ingle',
    name: 'Ingle',
    range: [8, 10],
    note: 'Piel fina y muy sensible, con nervios cerca de la superficie.',
    tip: 'Ropa holgada y una sesión sin prisas.',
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
    range: [7, 9],
    note: 'Hueso justo bajo la piel: la vibración de la máquina se nota a lo largo de la espalda.',
    tip: 'Respira hondo y suelta los hombros. La tensión lo hace más pesado.',
  },
  {
    id: 'gluteo',
    name: 'Glúteo',
    range: [2, 4],
    note: 'Zona acolchada y de las más cómodas, salvo hacia la parte baja.',
    tip: 'Ropa holgada: sentarte justo después puede molestar un poco.',
  },
  {
    id: 'brazo',
    name: 'Brazo',
    range: [2, 4],
    note: 'Músculo y piel firme. Una de las zonas más llevaderas para una primera pieza. La cara interna se nota algo más.',
    tip: 'Duerme bien la noche anterior y come algo antes de venir.',
  },
  {
    id: 'codo',
    name: 'Codo',
    range: [7, 9],
    note: 'Hueso y piel que se estira. Tanto el codo como su cara interna son sensibles.',
    tip: 'Mejor piezas pequeñas o sesiones cortas en esta zona.',
  },
  {
    id: 'antebrazo',
    name: 'Antebrazo',
    range: [2, 4],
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
    range: [2, 4],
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
    range: [2, 4],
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

/* ---------- Presupuesto y reserva ---------- */

export const bookingSteps = [
  { title: 'Escríbeme por WhatsApp', text: 'o rellena la consulta de abajo con tu idea, la zona y el tamaño que tienes en mente.' },
  { title: 'Te respondo', text: 'con un presupuesto orientativo y los próximos huecos de la agenda.' },
  { title: 'Reservas con la seña', text: 'de 20 € y empiezo a dibujar tu pieza.' },
  { title: 'Revisamos el diseño', text: 'juntos antes de la sesión y lo ajustamos si hace falta.' },
]

/* ---------- Opiniones ---------- */

export type Review = {
  text: string
  author: string
  /** true = texto de ejemplo que hay que sustituir por una reseña real de Google antes de publicar. */
  placeholder: boolean
}

/**
 * PENDIENTE: sustituir por 3 reseñas reales de la ficha de Google de 44Needles
 * (texto literal y nombre tal como aparece) y poner `placeholder: false`.
 */
export const reviews: Review[] = [
  {
    text: 'Le llevé una idea muy vaga y la convirtió en un diseño que encaja perfecto con mi brazo. Trato cercano y mucha paciencia.',
    author: 'Reseña de ejemplo',
    placeholder: true,
  },
  {
    text: 'Se nota el cuidado en cada punto. Me explicó todo el proceso y el curado ha ido genial.',
    author: 'Reseña de ejemplo',
    placeholder: true,
  },
  {
    text: 'Estudio impecable y material abierto delante de mí. Ya estoy pensando en la siguiente pieza.',
    author: 'Reseña de ejemplo',
    placeholder: true,
  },
]

/* ---------- Preguntas frecuentes (el JSON-LD FAQPage se genera de esta misma lista) ---------- */

export const faqs = [
  {
    q: '¿Tengo que ser mayor de edad?',
    a: 'Sí. Solo tatúo a mayores de 18 años.',
  },
  {
    q: '¿Cómo se calcula el precio?',
    a: 'Cada pieza se diseña a medida, así que no hay un precio único: depende del tamaño, la zona y el detalle. Cuéntame tu idea e indícame tu presupuesto orientativo en el formulario y lo hablamos.',
  },
  {
    q: '¿Hay que dejar seña?',
    a: 'Sí, la cita se confirma con una seña de 20 € que se descuenta del precio final el día de la sesión. Si necesitas cambiar la fecha, avísame con al menos 48 horas y movemos la seña; sin aviso, se pierde.',
  },
  {
    q: '¿Cómo puedo pagar?',
    a: 'Con Bizum o con tarjeta.',
  },
  {
    q: '¿Haces retoques?',
    a: 'Si tras el curado alguna zona necesita un repaso, lo vemos juntos y lo dejamos como tiene que estar.',
  },
  {
    q: '¿Aceptas cover-ups (tapar un tatuaje)?',
    a: 'Depende de lo que haya debajo: tamaño, oscuridad y zona. Mándame una foto clara por WhatsApp y te digo con sinceridad si se puede tapar con mi estilo o si conviene otra solución.',
  },
  {
    q: '¿Tatúas en color?',
    a: 'Trabajo sobre todo en negro y grises. Si quieres color o un estilo distinto, consúltamelo y te daré mi mejor consejo.',
  },
  {
    q: '¿Puedo tatuarme si estoy embarazada o tengo la piel delicada?',
    a: 'Durante el embarazo y la lactancia es mejor esperar. Si tienes la piel delicada o alguna afección, cuéntamelo antes y, si hace falta, consúltalo con tu médico.',
  },
  {
    q: '¿Qué medidas de higiene sigues?',
    a: 'Agujas y material estéril de un solo uso, abiertos delante de ti, y la zona de trabajo desinfectada antes de cada sesión.',
  },
]

/* ---------- Cuidados ---------- */

export const careSteps = [
  { title: 'Primeros días', text: 'Mantén el film el tiempo que te indique y no lo retires antes.' },
  { title: 'Limpieza e hidratación', text: 'Lava con agua y jabón neutro, seca sin frotar e hidrata con una capa fina.' },
  { title: 'Piscina y mar', text: 'Mejor esperar a que cure del todo.' },
  { title: 'Sol y rascado', text: 'Nada de sol directo ni de arrancar costras mientras cura.' },
]

/* ---------- Formulario de consulta ---------- */

export const consultOptions = {
  style: ['Puntillismo', 'Geometría', 'Black & Grey', 'Realismo', 'Aún no lo sé'],
  zone: ['Brazo', 'Antebrazo', 'Hombro', 'Espalda', 'Pecho', 'Pierna', 'Costillas', 'Otra'],
  size: ['Pequeño', 'Mediano', 'Grande', 'Manga / proyecto grande'],
  design: ['Sí', 'No', 'Tengo una idea'],
} as const
