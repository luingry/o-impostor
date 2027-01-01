import { AnimatePresence, motion } from 'motion/react'
import { useCallback, useEffect, useRef, useState, type Dispatch } from 'react'
import { displayName, roundPoints, timeLeft, type Action, type Round, type State } from './game'
import { install, installSnoozed, snoozeInstall, useInstallMode } from './install'
import { sfx } from './sound'
import { Button, Confetti, Screen, SecretCard, Sheet, clock, fit } from './ui'

interface Props {
  state: State
  dispatch: Dispatch<Action>
}
type RoundProps = Props & { round: Round }

const names = (list: string[]) => new Intl.ListFormat('pt-BR', { type: 'conjunction' }).format(list)

export function Home({ dispatch, state }: Props) {
  const [help, setHelp] = useState(false)
  const [inviting, setInviting] = useState(false)
  const installMode = useInstallMode()
  const { sound } = state.settings

  // Convida sozinho, depois que a abertura assenta.
  useEffect(() => {
    if (!installMode || installSnoozed()) return
    const id = setTimeout(() => setInviting(true), 1400)
    return () => clearTimeout(id)
  }, [installMode])

  return (
    <Screen className="home">
      <div className="home-art" aria-hidden="true">
        <motion.img src="/img/heroi.webp" alt="" initial={{ scale: 1.14 }} animate={{ scale: 1 }} transition={{ duration: 1.6, ease: [0.2, 0.8, 0.2, 1] }} />
      </div>
      <button
        type="button"
        className="icon-btn home-sound"
        aria-pressed={sound}
        aria-label="Som"
        onClick={() => dispatch({ type: 'settings', patch: { sound: !sound } })}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" />
          {sound ? <path d="M15.5 9a4 4 0 010 6M18 6.5a8 8 0 010 11" /> : <path d="M16 9.5l5 5M21 9.5l-5 5" />}
        </svg>
      </button>
      <div className="home-copy">
        <h1><span>O</span> Impostor</h1>
        <p>Todos recebem a mesma palavra. Menos um.</p>
        <Button onClick={() => dispatch({ type: 'go', phase: 'setup' })}>Jogar</Button>
        <div className="home-links">
          <Button variant="ghost" onClick={() => setHelp(true)}>Como jogar</Button>
          {installMode && <Button variant="ghost" onClick={() => setInviting(true)}>Instalar</Button>}
        </div>
      </div>
      {inviting && !help && installMode && (
        <InstallSheet
          ios={installMode === 'ios'}
          onClose={() => {
            snoozeInstall()
            setInviting(false)
          }}
        />
      )}
      {help && (
        <Sheet title="Como jogar" onClose={() => setHelp(false)}>
          <ol className="rules">
            <li><b>Passem o celular.</b> Cada um segura a carta e vê a palavra em segredo. O impostor só descobre que é o impostor.</li>
            <li><b>Conversem.</b> Na sua vez, diga algo ligado à palavra. Claro demais ajuda o impostor; vago demais levanta suspeita.</li>
            <li><b>Acusem.</b> Quando o tempo acabar, a mesa decide quem está fingindo.</li>
            <li><b>Última chance.</b> Impostor pego ainda vence se adivinhar a palavra.</li>
          </ol>
          <p className="note">Inocentes vencem: 1 ponto cada. Impostor escapa: 2 pontos. Pego, mas adivinha a palavra: 1 ponto.</p>
          <Button onClick={() => setHelp(false)}>Entendi</Button>
        </Sheet>
      )}
    </Screen>
  )
}

function InstallSheet({ ios, onClose }: { ios: boolean; onClose: () => void }) {
  return (
    <Sheet title="Instale O Impostor" onClose={onClose}>
      <div className="invite">
        <img src="/icons/icon-192.png" alt="" width="84" height="84" />
        <p>Fica na tela inicial do celular, abre em tela cheia e funciona sem internet.</p>
      </div>
      {ios ? (
        <>
          <ol className="rules">
            <li><b>Toque em Compartilhar.</b> É o quadrado com a seta para cima. Se não aparecer, toque antes em ⋯.</li>
            <li><b>Escolha Adicionar à Tela de Início.</b> Role a lista se precisar.</li>
          </ol>
          <Button onClick={onClose}>Entendi</Button>
        </>
      ) : (
        <div className="pair">
          <Button variant="ghost" onClick={onClose}>Agora não</Button>
          <Button onClick={() => { onClose(); void install() }}>Instalar</Button>
        </div>
      )}
    </Sheet>
  )
}

export function Deal({ state, dispatch, round }: RoundProps) {
  const { players, hint } = state.settings
  const player = players[round.dealIndex]
  const name = displayName(players, player.id)
  const last = round.dealIndex === players.length - 1
  const [seenBy, setSeenBy] = useState('')
  const seen = seenBy === player.id
  const onSeen = useCallback(() => setSeenBy(player.id), [player.id])

  return (
    <Screen className="deal">
      <div className="progress" role="img" aria-label={`Carta ${round.dealIndex + 1} de ${players.length}`}>
        {players.map((p, i) => <i key={p.id} className={i <= round.dealIndex ? 'on' : ''} />)}
      </div>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div
          key={player.id}
          className="deal-stage"
          initial={{ x: '110%', rotate: 9 }}
          animate={{ x: 0, rotate: 0 }}
          exit={{ x: '-120%', rotate: -12 }}
          transition={{ type: 'spring', stiffness: 210, damping: 25 }}
        >
          <div className="deal-name">
            <p>{round.dealIndex ? 'Passe o celular para' : 'Primeira carta para'}</p>
            <h1 style={fit(name, 13)}>{name}</h1>
          </div>
          <SecretCard round={round} playerId={player.id} hint={hint} onSeen={onSeen} />
        </motion.div>
      </AnimatePresence>
      <Button variant="ink" disabled={!seen} onClick={() => dispatch({ type: 'dealNext' })}>
        {!seen ? 'Só você pode olhar' : last ? 'Todos já viram' : 'Já vi, próximo'}
      </Button>
    </Screen>
  )
}

export function Ready({ state, dispatch, round }: RoundProps) {
  const name = displayName(state.settings.players, round.starterId)
  return (
    <Screen className="ready">
      <div className="ready-copy">
        <p>Quem começa é</p>
        <motion.h1 style={fit(name, 17)} initial={{ scale: 1.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.25, type: 'spring', stiffness: 320, damping: 20 }}>
          {name}
        </motion.h1>
        <p className="lead">Um de cada vez, digam algo ligado à palavra. Deixem o celular onde todos vejam o tempo.</p>
      </div>
      <Button onClick={() => dispatch({ type: 'talk', now: Date.now() })}>
        {round.total ? `Iniciar ${clock(round.total)}` : 'Iniciar conversa'}
      </Button>
    </Screen>
  )
}

export function Talk({ state, dispatch, round }: RoundProps) {
  const { players, hint } = state.settings
  const limited = round.total > 0
  const running = round.endsAt !== null
  const [now, setNow] = useState(Date.now)
  const [peek, setPeek] = useState(false)
  const [peekId, setPeekId] = useState<string | null>(null)
  const left = timeLeft(round, now)
  const secondsLeft = Math.ceil(left / 1000)
  const urgent = limited && secondsLeft <= 10

  useEffect(() => {
    if (!running) return
    setNow(Date.now())
    const id = setInterval(() => setNow(Date.now()), 200)
    return () => clearInterval(id)
  }, [running])

  useEffect(() => {
    if (!limited || !running) return
    if (secondsLeft === 0) {
      sfx.timeUp()
      dispatch({ type: 'vote' })
    } else if (secondsLeft <= 10) sfx.tick()
  }, [secondsLeft, limited, running, dispatch])

  const closePeek = () => {
    setPeek(false)
    setPeekId(null)
  }

  return (
    <Screen className={`talk ${urgent ? 'is-urgent' : ''}`}>
      <div className="level" aria-hidden="true" style={{ transform: `scaleY(${limited ? left / round.total : 1})` }} />
      <p className="talk-starter">{displayName(players, round.starterId)} começou. Sigam em roda.</p>
      <div className="talk-clock">
        {limited ? (
          <div className="digits" role="timer" aria-label={`Restam ${clock(left)}`}>
            {[...clock(left)].map((ch, i, all) => <span key={all.length - i} className={ch === ':' ? 'colon' : ''}>{ch}</span>)}
          </div>
        ) : (
          <h1 className="no-limit">Sem limite</h1>
        )}
        <p>{limited && !running ? 'Tempo pausado' : 'Quem está fingindo?'}</p>
      </div>
      {limited && (
        <div className="pair">
          <Button variant="ink" onClick={() => dispatch({ type: running ? 'pause' : 'resume', now: Date.now() })}>{running ? 'Pausar' : 'Continuar'}</Button>
          <Button variant="ink" onClick={() => dispatch({ type: 'addTime', ms: 60_000 })}>+1 min</Button>
        </div>
      )}
      <Button variant="ink" onClick={() => setPeek(true)}>Esqueci minha palavra</Button>
      <Button className="btn-bone" onClick={() => dispatch({ type: 'vote' })}>Acusar agora</Button>

      {peek && (
        <Sheet title={peekId ? displayName(players, peekId) : 'Quem quer rever a carta?'} onClose={closePeek}>
          {peekId ? (
            <>
              <SecretCard round={round} playerId={peekId} hint={hint} />
              <Button onClick={closePeek}>Voltar à conversa</Button>
            </>
          ) : (
            <div className="suspects">
              {players.map((p) => (
                <button key={p.id} type="button" className="suspect" onClick={() => { sfx.tap(); setPeekId(p.id) }}>
                  <span>{displayName(players, p.id)}</span>
                </button>
              ))}
            </div>
          )}
        </Sheet>
      )}
    </Screen>
  )
}

export function Vote({ state, dispatch, round }: RoundProps) {
  const { players } = state.settings
  const need = round.impostorIds.length
  const [chosen, setChosen] = useState<string[]>([])
  const toggle = (id: string) => {
    sfx.tap()
    setChosen((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id].slice(-need)))
  }
  const missing = need - chosen.length
  return (
    <Screen className="vote">
      <header>
        <h1>Quem é o impostor?</h1>
        <p>{need > 1 ? `São ${need} impostores. ` : ''}Contem até três e apontem juntos. Depois marquem aqui {need > 1 ? 'os mais votados' : 'o mais votado'}.</p>
      </header>
      <div className="suspects">
        {players.map((p, i) => (
          <motion.button
            key={p.id}
            type="button"
            className="suspect"
            aria-pressed={chosen.includes(p.id)}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.03 }}
            onClick={() => toggle(p.id)}
          >
            <span>{displayName(players, p.id)}</span>
          </motion.button>
        ))}
      </div>
      <footer className="dock">
        <Button disabled={missing > 0} onClick={() => dispatch({ type: 'accuse', ids: chosen })}>
          {missing > 0
            ? need > 1 ? `Marquem mais ${missing}` : 'Marquem um suspeito'
            : `Acusar ${names(chosen.map((id) => displayName(players, id)))}`}
        </Button>
      </footer>
    </Screen>
  )
}

const SUSPENSE = 3000

export function Reveal({ state, dispatch, round }: RoundProps) {
  const [index, setIndex] = useState(0)
  const [shown, setShown] = useState(false)
  const id = round.accusedIds[index]
  const impostor = round.impostorIds.includes(id)
  const name = displayName(state.settings.players, id)
  const last = index === round.accusedIds.length - 1

  useEffect(() => {
    sfx.heartbeat()
    const beat = setInterval(sfx.heartbeat, 850)
    const end = setTimeout(() => {
      clearInterval(beat)
      setShown(true)
      if (impostor) sfx.impostor()
      else sfx.innocent()
    }, SUSPENSE)
    return () => {
      clearInterval(beat)
      clearTimeout(end)
    }
  }, [index, impostor])

  const next = () => {
    if (last) return dispatch({ type: 'revealed' })
    setShown(false)
    setIndex(index + 1)
  }

  return (
    <Screen className={`reveal ${shown ? 'is-shown' : ''}`}>
      <div className="reveal-art" key={id} aria-hidden="true">
        <img src="/img/inocente.webp" alt="" />
        {/* Mesmo enquadramento: a máscara parece sair do rosto. */}
        {impostor && <img src="/img/impostor.webp" alt="" className="unmask" />}
      </div>
      <div className="reveal-copy" aria-live="assertive">
        <h1 style={fit(name, 13)}>{name}</h1>
        <AnimatePresence mode="wait" initial={false}>
          {shown ? (
            <motion.p key="v" className="verdict" initial={{ scale: 1.9, opacity: 0, rotate: -7 }} animate={{ scale: 1, opacity: 1, rotate: -2 }} transition={{ type: 'spring', stiffness: 420, damping: 19 }}>
              {impostor ? 'é impostor' : 'é inocente'}
            </motion.p>
          ) : (
            <motion.p key="s" className="waiting" exit={{ opacity: 0, transition: { duration: 0.08 } }}>é…</motion.p>
          )}
        </AnimatePresence>
      </div>
      <Button variant={shown ? 'main' : 'ghost'} disabled={!shown} onClick={next}>
        {!shown ? 'Segurem a respiração' : last ? 'Continuar' : 'Próximo acusado'}
      </Button>
    </Screen>
  )
}

export function Guess({ state, dispatch, round }: RoundProps) {
  const who = names(round.impostorIds.map((id) => displayName(state.settings.players, id)))
  const many = round.impostorIds.length > 1
  return (
    <Screen className="guess">
      <div className="ready-copy">
        <p>Última chance de</p>
        <h1 style={fit(who, 13)}>{who}</h1>
        <p className="lead">
          {many ? 'Combinem e digam' : 'Diga'} em voz alta qual é a palavra. {many ? 'Se acertarem, vencem' : 'Se acertar, vence'} a partida.
        </p>
      </div>
      <p className="note">Inocentes, sem soltar a palavra: o palpite está certo?</p>
      <div className="pair">
        <Button variant="ghost" onClick={() => dispatch({ type: 'guess', correct: true })}>Acertou</Button>
        <Button onClick={() => dispatch({ type: 'guess', correct: false })}>Errou</Button>
      </div>
    </Screen>
  )
}

export function Result({ state, dispatch, round, onAgain }: RoundProps & { onAgain: () => void }) {
  const { players } = state.settings
  const innocents = round.outcome === 'innocents'
  const many = round.impostorIds.length > 1
  const who = names(round.impostorIds.map((id) => displayName(players, id)))
  const played = useRef(false)
  useEffect(() => {
    if (played.current) return
    played.current = true
    if (innocents) sfx.win()
    else sfx.lose()
  }, [innocents])

  const title = innocents ? 'Inocentes vencem' : many ? 'Impostores vencem' : 'Impostor vence'
  const story = innocents
    ? `A mesa pegou ${who}, e o palpite final errou a palavra.`
    : round.outcome === 'guessed'
      ? `A mesa pegou ${who}, mas o palpite final acertou a palavra.`
      : `${who} ${many ? 'enganaram' : 'enganou'} a mesa.`
  const ranking = [...players].sort((a, b) => (state.scores[b.id] ?? 0) - (state.scores[a.id] ?? 0))

  return (
    <Screen className="result">
      <div className="result-art">
        <motion.img
          src={innocents ? '/img/vit_inocentes.webp' : '/img/vit_impostor.webp'}
          alt={innocents ? 'A multidão aponta para o impostor desmascarado' : 'O impostor descansa sobre uma pilha de máscaras'}
          initial={{ scale: 1.25 }}
          animate={{ scale: 1.04 }}
          transition={{ duration: 1.1, ease: [0.2, 0.8, 0.2, 1] }}
        />
        {innocents && <Confetti />}
      </div>
      <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, type: 'spring', stiffness: 300, damping: 22 }}>{title}</motion.h1>
      <p className="lead">{story}</p>
      <div className="word-box">
        <small>A palavra era</small>
        <strong style={fit(round.word, 10)}>{round.word}</strong>
      </div>
      <section aria-labelledby="t-score">
        <div className="section-head">
          <h2 id="t-score">Placar</h2>
          <button type="button" className="link" onClick={() => dispatch({ type: 'resetScores' })}>Zerar</button>
        </div>
        <ol className="scores">
          {ranking.map((p, i) => {
            const gain = state.scores[p.id] === undefined ? 0 : roundPoints(round, p.id)
            return (
              <motion.li key={p.id} layout initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.35 + i * 0.04 }}>
                <span>{displayName(players, p.id)}{round.impostorIds.includes(p.id) && <em>impostor</em>}</span>
                {gain > 0 && <i>+{gain}</i>}
                <b>{state.scores[p.id] ?? 0}</b>
              </motion.li>
            )
          })}
        </ol>
      </section>
      <footer className="dock">
        <div className="pair">
          <Button variant="ghost" onClick={() => dispatch({ type: 'go', phase: 'setup' })}>Ajustes</Button>
          <Button onClick={onAgain}>Jogar de novo</Button>
        </div>
      </footer>
    </Screen>
  )
}
