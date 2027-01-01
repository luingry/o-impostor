import { AnimatePresence } from 'motion/react'
import { useEffect, useReducer, useState } from 'react'
import { createRound, loadState, reducer, saveState } from './game'
import { Deal, Guess, Home, Ready, Result, Reveal, Talk, Vote } from './screens'
import { Setup } from './setup'
import { setSoundEnabled } from './sound'
import { Button, Sheet } from './ui'

interface InstallEvent extends Event {
  prompt: () => Promise<void>
}

const ART = ['inocente', 'impostor', 'vit_inocentes', 'vit_impostor']

/** Mantém a tela acesa enquanto `on`; o navegador solta a trava ao sair da aba. */
function useWakeLock(on: boolean) {
  useEffect(() => {
    if (!on || !navigator.wakeLock) return
    let lock: WakeLockSentinel | null = null
    let gone = false
    const ask = async () => {
      if (document.visibilityState !== 'visible') return
      try {
        lock = await navigator.wakeLock.request('screen')
        if (gone) void lock.release()
      } catch {
        // Bateria fraca ou permissão negada: o jogo segue normalmente.
      }
    }
    void ask()
    document.addEventListener('visibilitychange', ask)
    return () => {
      gone = true
      document.removeEventListener('visibilitychange', ask)
      void lock?.release()
    }
  }, [on])
}

export function App() {
  const [state, dispatch] = useReducer(reducer, undefined, loadState)
  const [leaving, setLeaving] = useState(false)
  const [installEvent, setInstallEvent] = useState<InstallEvent | null>(null)
  const { phase, round, settings } = state
  const playing = phase !== 'home' && phase !== 'setup' && phase !== 'result'

  setSoundEnabled(settings.sound)
  useWakeLock(playing)
  useEffect(() => saveState(state), [state])

  useEffect(() => {
    for (const name of ART) new Image().src = `/img/${name}.webp`
    const offer = (e: Event) => {
      e.preventDefault()
      setInstallEvent(e as InstallEvent)
    }
    const installed = () => setInstallEvent(null)
    window.addEventListener('beforeinstallprompt', offer)
    window.addEventListener('appinstalled', installed)
    return () => {
      window.removeEventListener('beforeinstallprompt', offer)
      window.removeEventListener('appinstalled', installed)
    }
  }, [])

  // O botão Voltar do celular volta ao início ou pergunta antes de abandonar a partida.
  useEffect(() => {
    if (phase === 'home') return
    if (!history.state?.inGame) history.pushState({ inGame: true }, '')
    const back = () => {
      if (!playing) return dispatch({ type: 'go', phase: 'home' })
      history.pushState({ inGame: true }, '')
      setLeaving(true)
    }
    window.addEventListener('popstate', back)
    return () => window.removeEventListener('popstate', back)
  }, [phase, playing])

  const start = () => dispatch({ type: 'start', ...createRound(settings, state.used) })
  const install = installEvent && (() => void installEvent.prompt().then(() => setInstallEvent(null)))
  const props = { state, dispatch }

  return (
    <div className="app">
      <AnimatePresence mode="wait" initial={false}>
        {phase === 'home' && <Home key="home" {...props} install={install} />}
        {phase === 'setup' && <Setup key="setup" {...props} onStart={start} />}
        {round && phase === 'deal' && <Deal key="deal" {...props} round={round} />}
        {round && phase === 'ready' && <Ready key="ready" {...props} round={round} />}
        {round && phase === 'talk' && <Talk key="talk" {...props} round={round} />}
        {round && phase === 'vote' && <Vote key="vote" {...props} round={round} />}
        {round && phase === 'reveal' && <Reveal key="reveal" {...props} round={round} />}
        {round && phase === 'guess' && <Guess key="guess" {...props} round={round} />}
        {round && phase === 'result' && <Result key="result" {...props} round={round} onAgain={start} />}
      </AnimatePresence>
      {playing && (
        <button type="button" className="icon-btn leave" aria-label="Sair da partida" onClick={() => setLeaving(true)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      )}
      {leaving && (
        <Sheet title="Sair da partida?" onClose={() => setLeaving(false)}>
          <p>Esta rodada será descartada. Jogadores e placar continuam salvos.</p>
          <div className="pair">
            <Button variant="ghost" onClick={() => { setLeaving(false); dispatch({ type: 'go', phase: 'setup' }) }}>Sair</Button>
            <Button onClick={() => setLeaving(false)}>Continuar</Button>
          </div>
        </Sheet>
      )}
    </div>
  )
}
