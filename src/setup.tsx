import { AnimatePresence, motion } from 'motion/react'
import { useRef, type Dispatch } from 'react'
import {
  MAX_PLAYERS, MAX_SECONDS, MIN_PLAYERS, MIN_SECONDS, NAME_MAX, maxImpostors, newId,
  type Action, type State,
} from './game'
import { sfx } from './sound'
import { Button, Screen, clock } from './ui'
import { CATEGORIES } from './words'

const PRESETS = [60, 180, 300, 480]

export function Setup({ state, dispatch, onStart }: { state: State; dispatch: Dispatch<Action>; onStart: () => void }) {
  const { settings } = state
  const { players, impostors, seconds, categories, hint } = settings
  const list = useRef<HTMLUListElement>(null)
  const set = (patch: Partial<State['settings']>) => dispatch({ type: 'settings', patch })
  const limit = maxImpostors(players.length)
  const all = categories.length === CATEGORIES.length

  const addPlayer = () => {
    if (players.length >= MAX_PLAYERS) return
    set({ players: [...players, { id: newId(), name: '' }] })
    requestAnimationFrame(() => list.current?.querySelector<HTMLInputElement>('li:last-child input')?.focus())
  }
  const focusNext = (index: number) => {
    const inputs = list.current?.querySelectorAll('input')
    if (inputs && index + 1 < inputs.length) inputs[index + 1].focus()
    else addPlayer()
  }
  const toggle = (id: string) => {
    sfx.tap()
    set({ categories: categories.includes(id) ? categories.filter((c) => c !== id) : [...categories, id] })
  }

  return (
    <Screen className="setup">
      <header className="bar">
        <button type="button" className="icon-btn" aria-label="Voltar ao início" onClick={() => dispatch({ type: 'go', phase: 'home' })}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
        </button>
        <h1>Nova partida</h1>
      </header>

      <section aria-labelledby="t-players">
        <div className="section-head">
          <h2 id="t-players">Jogadores</h2>
          <span>{players.length}</span>
        </div>
        <ul className="players" ref={list}>
          <AnimatePresence initial={false}>
            {players.map((p, i) => (
              <motion.li
                key={p.id}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
              >
                <div className="player-row">
                  <input
                    value={p.name}
                    placeholder={`Jogador ${i + 1}`}
                    aria-label={`Nome do jogador ${i + 1}`}
                    maxLength={NAME_MAX}
                    autoComplete="off"
                    autoCapitalize="words"
                    enterKeyHint="next"
                    onChange={(e) => set({ players: players.map((q) => (q.id === p.id ? { ...q, name: e.target.value } : q)) })}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault()
                        focusNext(i)
                      }
                    }}
                  />
                  <button
                    type="button"
                    className="icon-btn"
                    aria-label={`Remover ${p.name || `jogador ${i + 1}`}`}
                    disabled={players.length <= MIN_PLAYERS}
                    onClick={() => set({ players: players.filter((q) => q.id !== p.id) })}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
                  </button>
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
        <Button variant="ghost" onClick={addPlayer} disabled={players.length >= MAX_PLAYERS}>
          {players.length >= MAX_PLAYERS ? `Máximo de ${MAX_PLAYERS} jogadores` : 'Adicionar jogador'}
        </Button>
      </section>

      <section aria-labelledby="t-impostors">
        <div className="section-head"><h2 id="t-impostors">Impostores</h2></div>
        <div className="segments" role="radiogroup" aria-labelledby="t-impostors">
          {[1, 2, 3].map((n) => (
            <button key={n} type="button" role="radio" aria-checked={impostors === n} disabled={n > limit} onClick={() => { sfx.tap(); set({ impostors: n }) }}>
              {impostors === n && <motion.span layoutId="seg" className="segment-on" transition={{ type: 'spring', stiffness: 500, damping: 38 }} />}
              <b>{n}</b>
            </button>
          ))}
        </div>
        {limit < 3 && <p className="note">Para {limit + 1} impostores, joguem com {limit * 2 + 3} pessoas ou mais.</p>}
      </section>

      <section aria-labelledby="t-time">
        <div className="section-head"><h2 id="t-time">Tempo de conversa</h2></div>
        <div className="time-control">
          <button type="button" className="step" aria-label="Menos 30 segundos" disabled={!seconds || seconds <= MIN_SECONDS} onClick={() => { sfx.tap(); set({ seconds: Math.max(MIN_SECONDS, seconds - 30) }) }}>−</button>
          <output aria-live="polite">{seconds ? clock(seconds * 1000) : 'Sem limite'}</output>
          <button type="button" className="step" aria-label="Mais 30 segundos" disabled={!seconds || seconds >= MAX_SECONDS} onClick={() => { sfx.tap(); set({ seconds: Math.min(MAX_SECONDS, seconds + 30) }) }}>+</button>
        </div>
        <div className="chips">
          {PRESETS.map((s) => (
            <button key={s} type="button" aria-pressed={seconds === s} onClick={() => { sfx.tap(); set({ seconds: s }) }}>{s / 60} min</button>
          ))}
          <button type="button" aria-pressed={seconds === 0} onClick={() => { sfx.tap(); set({ seconds: 0 }) }}>Sem limite</button>
        </div>
      </section>

      <section aria-labelledby="t-cats">
        <div className="section-head">
          <h2 id="t-cats">Categorias</h2>
          <button type="button" className="link" onClick={() => { sfx.tap(); set({ categories: all ? [] : CATEGORIES.map((c) => c.id) }) }}>
            {all ? 'Limpar' : 'Marcar todas'}
          </button>
        </div>
        <div className="cats">
          {CATEGORIES.map((c) => (
            <button key={c.id} type="button" className="cat" aria-pressed={categories.includes(c.id)} onClick={() => toggle(c.id)}>
              <img src={`/img/cat/${c.id}.webp`} alt="" draggable={false} />
              <span>{c.name}</span>
            </button>
          ))}
        </div>
      </section>

      <section>
        <label className="switch">
          <span>
            <b>Dica para o impostor</b>
            <small>Ele vê a categoria da palavra.</small>
          </span>
          <input type="checkbox" role="switch" checked={hint} onChange={(e) => { sfx.tap(); set({ hint: e.target.checked }) }} />
        </label>
      </section>

      <footer className="dock">
        <Button onClick={onStart} disabled={!categories.length}>
          {categories.length ? 'Distribuir cartas' : 'Escolha uma categoria'}
        </Button>
      </footer>
    </Screen>
  )
}
