import { useSyncExternalStore } from 'react'

interface InstallEvent extends Event {
  prompt: () => Promise<unknown>
}

/** `prompt`: o navegador abre a própria janela; `ios`: só dá para ensinar o caminho. */
export type InstallMode = 'prompt' | 'ios' | null

const KEY = 'o-impostor:instalar-depois'
const WAIT = 7 * 24 * 60 * 60 * 1000

let event: InstallEvent | null = null
const listeners = new Set<() => void>()
const update = (next: InstallEvent | null) => {
  event = next
  listeners.forEach((l) => l())
}

// Registrado ao carregar o módulo: o evento pode chegar antes da primeira tela.
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault()
  update(e as InstallEvent)
})
window.addEventListener('appinstalled', () => update(null))

const installed = () =>
  matchMedia('(display-mode: standalone)').matches || (navigator as { standalone?: boolean }).standalone === true

// O iPad se apresenta como Mac; a tela de toque entrega.
const isIos = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)

const mode = (): InstallMode => (installed() ? null : event ? 'prompt' : isIos ? 'ios' : null)

export const useInstallMode = () =>
  useSyncExternalStore((listener) => {
    listeners.add(listener)
    return () => listeners.delete(listener)
  }, mode)

/** Precisa vir de um toque: o navegador recusa abrir a janela sozinho. */
export async function install() {
  const current = event
  update(null) // cada evento só serve uma vez
  await current?.prompt()
}

/** Depois de um "Agora não", o convite automático espera uma semana. */
export const snoozeInstall = () => {
  try {
    localStorage.setItem(KEY, String(Date.now()))
  } catch {
    // Sem armazenamento, o convite volta na próxima visita.
  }
}

export const installSnoozed = () => {
  try {
    return Date.now() - Number(localStorage.getItem(KEY) ?? 0) < WAIT
  } catch {
    return false
  }
}
