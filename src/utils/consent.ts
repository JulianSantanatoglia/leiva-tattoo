import { useSyncExternalStore } from 'react'

/**
 * Consentimiento de cookies de terceros. La web solo usa una: el mapa de Google Maps.
 * Hasta que la persona acepta, el mapa no se carga (y Google no instala nada).
 * La elección se guarda en localStorage (almacenamiento técnico, exento de consentimiento).
 */
export type Consent = 'granted' | 'denied' | null

const KEY = 'leiva-cookies-maps'

type State = { consent: Consent; bannerOpen: boolean }

function readStored(): Consent {
  try {
    const v = localStorage.getItem(KEY)
    return v === 'granted' || v === 'denied' ? v : null
  } catch {
    return null
  }
}

let state: State = (() => {
  const consent = readStored()
  return { consent, bannerOpen: consent === null }
})()

const listeners = new Set<() => void>()
const emit = () => listeners.forEach((l) => l())

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function setConsent(consent: Exclude<Consent, null>): void {
  try {
    localStorage.setItem(KEY, consent)
  } catch {
    // Sin almacenamiento (modo privado, bloqueado…): la elección vale solo para esta visita.
  }
  state = { consent, bannerOpen: false }
  emit()
}

/** Vuelve a mostrar el aviso para cambiar la elección (enlace «Cookies» del pie). */
export function openCookieBanner(): void {
  state = { ...state, bannerOpen: true }
  emit()
}

export function useConsent(): State {
  return useSyncExternalStore(subscribe, () => state, () => state)
}
