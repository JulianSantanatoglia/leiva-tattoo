/**
 * Siluetas del mapa del dolor (viewBox 0 0 200 430, eje de simetría x = 100).
 * Las regiones con `mirror` se dibujan dos veces: tal cual y reflejadas sobre el eje.
 */
export type BodyRegion = {
  zone: string
  d: string
  mirror?: boolean
}

export type BodyView = {
  id: 'front' | 'back'
  label: string
  regions: BodyRegion[]
}

export const BODY_VIEWBOX = { width: 200, height: 430 }

/* Cabeza: elipse de centro (100, 31) y radios 16 × 20. Delante se parte en cráneo y cara por la línea del pelo. */
const scalpFront: BodyRegion = { zone: 'cabeza', d: 'M85.7 22 A16 20 0 0 1 114.3 22 Q100 18 85.7 22 Z' }
const face: BodyRegion = { zone: 'cara', d: 'M85.7 22 Q100 18 114.3 22 A16 20 0 1 1 85.7 22 Z' }
const headBack: BodyRegion = { zone: 'cabeza', d: 'M84 31 A16 20 0 1 1 116 31 A16 20 0 1 1 84 31 Z' }

const neck: BodyRegion = { zone: 'cuello', d: 'M92 47 L108 47 L111 64 L100 66 L89 64 Z' }
const shoulder: BodyRegion = {
  zone: 'hombro',
  d: 'M89 64 Q72 66 63 72 Q55 80 56 98 L72 100 Q74 84 80 76 Z',
  mirror: true,
}

/** Brazo y pierna comparten forma delante y detrás; solo cambia la zona asignada. */
const limbs = (lowerLeg: 'espinilla' | 'gemelo', thighTop: string): BodyRegion[] => [
  { zone: 'brazo', d: 'M56 98 L72 100 Q66 126 61 150 L46 148 Q48 122 56 98 Z', mirror: true },
  { zone: 'codo', d: 'M46 148 L61 150 L58 164 L43 161 Z', mirror: true },
  { zone: 'antebrazo', d: 'M43 161 L58 164 Q54 190 51 212 L38 209 Q39 185 43 161 Z', mirror: true },
  {
    zone: 'manos',
    d: 'M38 209 L51 212 Q53 222 52 232 Q49 246 42 248 Q34 244 33 232 Q34 220 38 209 Z',
    mirror: true,
  },
  { zone: 'muslo', d: `${thighTop} L99 220 Q97 255 94 292 L76 292 Q69 250 71 200 Z`, mirror: true },
  { zone: 'rodilla', d: 'M76 292 L94 292 Q96 305 93 318 L79 318 Q75 305 76 292 Z', mirror: true },
  { zone: lowerLeg, d: 'M79 318 L93 318 Q94 355 90 392 L81 392 Q77 355 79 318 Z', mirror: true },
  {
    zone: 'pies',
    d: 'M81 392 L90 392 Q92 402 94 412 Q95 420 88 421 L78 421 Q74 418 77 410 Q80 402 81 392 Z',
    mirror: true,
  },
]

export const bodyViews: BodyView[] = [
  {
    id: 'front',
    label: 'Frontal',
    regions: [
      scalpFront,
      face,
      neck,
      shoulder,
      {
        zone: 'pecho',
        d: 'M89 64 L100 66 L100 122 L86 124 Q80 123 76 118 Q72 108 72 100 Q74 84 80 76 Z',
        mirror: true,
      },
      {
        zone: 'costillas',
        d: 'M72 100 Q72 108 76 118 Q80 123 86 124 Q85 145 88 164 L78 168 Q71 135 72 100 Z',
        mirror: true,
      },
      { zone: 'abdomen', d: 'M100 122 L100 196 L86 194 Q84 180 78 168 L88 164 Q85 145 86 124 Z', mirror: true },
      { zone: 'cadera', d: 'M78 168 Q84 180 86 194 L100 196 L100 212 L71 200 Q72 185 78 168 Z', mirror: true },
      ...limbs('espinilla', 'M71 200 L100 212'),
      // Subzonas: van al final para pintarse encima y recibir el clic antes que la zona que las contiene.
      { zone: 'esternon', d: 'M96 70 L104 70 L104 120 L100 123 L96 120 Z' },
      { zone: 'axila', d: 'M64 88 Q70 84 75 90 L76 108 Q71 110 68 104 Z', mirror: true },
      { zone: 'ingle', d: 'M82 197 L100 205 L100 212 L78 202 Z', mirror: true },
    ],
  },
  {
    id: 'back',
    label: 'Posterior',
    regions: [
      headBack,
      neck,
      shoulder,
      {
        zone: 'espalda',
        d: 'M89 64 L96 66 L96 196 L86 194 Q84 180 78 168 Q71 135 72 100 Q74 84 80 76 Z',
        mirror: true,
      },
      { zone: 'columna', d: 'M96 66 L104 66 L104 196 L96 196 Z' },
      {
        zone: 'gluteo',
        d: 'M78 168 Q84 180 86 194 L100 196 L100 214 Q96 228 86 228 Q73 224 71 200 Q72 185 78 168 Z',
        mirror: true,
      },
      ...limbs('gemelo', 'M71 200 Q73 224 86 228 Q96 228 100 214'),
    ],
  },
]
