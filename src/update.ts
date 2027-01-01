import { useEffect, useSyncExternalStore } from 'react'

let ready = false
const listeners = new Set<() => void>()

/** Registra o service worker e procura versão nova ao abrir, ao voltar para o app e de hora em hora. */
export function watchUpdates() {
  const sw = navigator.serviceWorker
  if (!import.meta.env.PROD || !sw) return
  // Na primeira visita a troca de controle é a própria instalação, não uma atualização.
  let controlled = Boolean(sw.controller)
  sw.addEventListener('controllerchange', () => {
    if (!controlled) {
      controlled = true
      return
    }
    ready = true
    listeners.forEach((l) => l())
  })
  void sw.register('/sw.js', { updateViaCache: 'none' }).then((registration) => {
    const check = () => {
      // Sem internet a busca falha; a próxima volta ao app tenta de novo.
      if (document.visibilityState === 'visible') registration.update().catch(() => {})
    }
    document.addEventListener('visibilitychange', check)
    setInterval(check, 60 * 60 * 1000)
  }, () => {})
}

/** Recarrega na versão nova quando `safe`; no meio da partida, espera. O estado do jogo fica salvo. */
export function useAutoUpdate(safe: boolean) {
  const pending = useSyncExternalStore((listener) => {
    listeners.add(listener)
    return () => listeners.delete(listener)
  }, () => ready)
  useEffect(() => {
    if (!pending || !safe) return
    const go = () => {
      if (document.activeElement instanceof HTMLInputElement) return
      location.reload()
    }
    go()
    // Com um nome sendo digitado, recarrega assim que o campo perder o foco.
    const later = () => setTimeout(go)
    document.addEventListener('focusout', later)
    return () => document.removeEventListener('focusout', later)
  }, [pending, safe])
}
