/**
 * Escala de rojos apagados para el dolor (1–10): de un rojo grisáceo casi neutro
 * a un rojo sangre oscuro. Sube la saturación, nunca el brillo, para que no chille.
 */
export function painColor(level: number): string {
  const t = Math.min(1, Math.max(0, (level - 1) / 9))
  const sat = 12 + t * 50 // 12% → 62%
  const light = 47 - t * 11 // 47% → 36%
  return `hsl(4 ${sat.toFixed(1)}% ${light.toFixed(1)}%)`
}
