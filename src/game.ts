import { CATEGORIES, similarWords } from './words'

export const MIN_PLAYERS = 3
export const MAX_PLAYERS = 16
export const MIN_SECONDS = 30
export const MAX_SECONDS = 15 * 60
export const NAME_MAX = 14

export interface Player {
  id: string
  name: string
}

export type Hint = 'none' | 'category' | 'similar'

export interface Settings {
  players: Player[]
  impostors: number
  /** Duração da conversa em segundos; 0 = sem limite. */
  seconds: number
  categories: string[]
  /** O que o impostor vê na carta dele. */
  hint: Hint
  sound: boolean
}

export type Outcome = 'innocents' | 'escaped' | 'guessed'

export interface Round {
  word: string
  categoryId: string
  /** Palavra parecida, usada como dica do impostor. */
  similar: string
  impostorIds: string[]
  starterId: string
  dealIndex: number
  /** Tempo total da conversa em ms (inclui acréscimos); 0 = sem limite. */
  total: number
  /** Preenchido enquanto o relógio corre. */
  endsAt: number | null
  /** Tempo restante em ms, válido com o relógio parado. */
  remaining: number
  accusedIds: string[]
  outcome: Outcome | null
}

export type Phase = 'home' | 'setup' | 'deal' | 'ready' | 'talk' | 'vote' | 'reveal' | 'guess' | 'result'

export interface State {
  phase: Phase
  settings: Settings
  round: Round | null
  scores: Record<string, number>
  used: string[]
  version: number
}

export type Rng = () => number

const secureRng: Rng = () => crypto.getRandomValues(new Uint32Array(1))[0] / 2 ** 32

export const newId = () => secureRng().toString(36).slice(2, 10)

export const maxImpostors = (players: number) => Math.min(3, Math.max(1, Math.floor((players - 1) / 2)))

/** Nome digitado ou, se vazio, a posição do jogador na lista. */
export const displayName = (players: Player[], id: string) => {
  const index = players.findIndex((p) => p.id === id)
  return players[index]?.name.trim() || `Jogador ${index + 1}`
}

const pick = <T>(items: T[], rng: Rng) => items[Math.floor(rng() * items.length)]

const sample = <T>(items: T[], count: number, rng: Rng) => {
  const pool = [...items]
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[pool[i], pool[j]] = [pool[j], pool[i]]
  }
  return pool.slice(0, count)
}

const usedKey = (categoryId: string, word: string) => `${categoryId}:${word}`

/** Sorteia uma palavra ainda não usada; quando acabam, as categorias escolhidas recomeçam. */
export function drawWord(categories: string[], used: string[], rng: Rng = secureRng) {
  const chosen = CATEGORIES.filter((c) => categories.includes(c.id))
  const remaining = (history: string[]) =>
    chosen
      .map((c) => ({ id: c.id, words: c.words.filter((w) => !history.includes(usedKey(c.id, w))) }))
      .filter((c) => c.words.length > 0)

  let history = used
  let open = remaining(history)
  if (open.length === 0) {
    history = used.filter((key) => !categories.includes(key.split(':')[0]))
    open = remaining(history)
  }
  const category = pick(open, rng)
  const word = pick(category.words, rng)
  return { word, categoryId: category.id, used: [...history, usedKey(category.id, word)] }
}

export function createRound(settings: Settings, used: string[], rng: Rng = secureRng) {
  const draw = drawWord(settings.categories, used, rng)
  const ids = settings.players.map((p) => p.id)
  const total = settings.seconds * 1000
  const round: Round = {
    word: draw.word,
    categoryId: draw.categoryId,
    similar: pick(similarWords(draw.categoryId, draw.word), rng),
    impostorIds: sample(ids, Math.min(settings.impostors, maxImpostors(ids.length)), rng),
    starterId: pick(ids, rng),
    dealIndex: 0,
    total,
    endsAt: null,
    remaining: total,
    accusedIds: [],
    outcome: null,
  }
  return { round, used: draw.used }
}

export const timeLeft = (round: Round, now: number) =>
  round.endsAt === null ? round.remaining : Math.max(0, round.endsAt - now)

export const allCaught = (round: Round) => round.impostorIds.every((id) => round.accusedIds.includes(id))

/** Pontos que cada jogador ganha na rodada. */
export function roundPoints(round: Round, playerId: string) {
  const impostor = round.impostorIds.includes(playerId)
  if (round.outcome === 'innocents') return impostor ? 0 : 1
  if (round.outcome === 'escaped') return impostor ? 2 : 0
  if (round.outcome === 'guessed') return impostor ? 1 : 0
  return 0
}

export type Action =
  | { type: 'go'; phase: 'home' | 'setup' }
  | { type: 'settings'; patch: Partial<Settings> }
  | { type: 'start'; round: Round; used: string[] }
  | { type: 'dealNext' }
  | { type: 'talk'; now: number }
  | { type: 'pause'; now: number }
  | { type: 'resume'; now: number }
  | { type: 'addTime'; ms: number }
  | { type: 'vote' }
  | { type: 'accuse'; ids: string[] }
  | { type: 'revealed' }
  | { type: 'guess'; correct: boolean }
  | { type: 'resetScores' }

const clampSettings = (s: Settings): Settings => ({
  ...s,
  impostors: Math.min(Math.max(1, s.impostors), maxImpostors(s.players.length)),
})

const finish = (state: State, round: Round, outcome: Outcome): State => {
  const ended = { ...round, outcome }
  const scores = { ...state.scores }
  for (const { id } of state.settings.players) scores[id] = (scores[id] ?? 0) + roundPoints(ended, id)
  return { ...state, phase: 'result', round: ended, scores }
}

export function reducer(state: State, action: Action): State {
  const { round } = state
  switch (action.type) {
    case 'go':
      return { ...state, phase: action.phase, round: null }
    case 'settings':
      return { ...state, settings: clampSettings({ ...state.settings, ...action.patch }) }
    case 'start':
      return { ...state, phase: 'deal', round: action.round, used: action.used }
    case 'resetScores':
      return { ...state, scores: {} }
  }
  if (!round) return state
  switch (action.type) {
    case 'dealNext': {
      if (state.phase !== 'deal') return state
      const dealIndex = round.dealIndex + 1
      return dealIndex < state.settings.players.length
        ? { ...state, round: { ...round, dealIndex } }
        : { ...state, phase: 'ready' }
    }
    case 'talk':
      return { ...state, phase: 'talk', round: { ...round, endsAt: round.total ? action.now + round.remaining : null } }
    case 'pause':
      return { ...state, round: { ...round, remaining: timeLeft(round, action.now), endsAt: null } }
    case 'resume':
      return { ...state, round: { ...round, endsAt: action.now + round.remaining } }
    case 'addTime':
      return {
        ...state,
        round: {
          ...round,
          total: round.total + action.ms,
          remaining: round.remaining + action.ms,
          endsAt: round.endsAt === null ? null : round.endsAt + action.ms,
        },
      }
    case 'vote':
      return state.phase === 'talk' ? { ...state, phase: 'vote', round: { ...round, endsAt: null, remaining: 0 } } : state
    case 'accuse':
      return { ...state, phase: 'reveal', round: { ...round, accusedIds: action.ids } }
    case 'revealed':
      if (state.phase !== 'reveal') return state
      return allCaught(round) ? { ...state, phase: 'guess' } : finish(state, round, 'escaped')
    case 'guess':
      if (state.phase !== 'guess') return state
      return finish(state, round, action.correct ? 'guessed' : 'innocents')
  }
}

const KEY = 'o-impostor:v1'

export const initialState = (): State => ({
  phase: 'home',
  settings: {
    players: Array.from({ length: 4 }, () => ({ id: newId(), name: '' })),
    impostors: 1,
    seconds: 180,
    categories: [],
    hint: 'category',
    sound: true,
  },
  round: null,
  scores: {},
  used: [],
  version: 2,
})

export function loadState(): State {
  const fresh = initialState()
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? 'null') as State | null
    if (!saved?.settings?.players?.length) return fresh
    const settings = clampSettings({ ...fresh.settings, ...saved.settings })
    // Até a versão 1 todas vinham marcadas; quem nunca mexeu passa ao novo padrão, sem nenhuma.
    const { version = 1, known = 12 } = saved as Partial<State> & { known?: number }
    if (version < 2 && settings.categories.length === known) settings.categories = []
    settings.categories = settings.categories.filter((id) => CATEGORIES.some((c) => c.id === id))
    // Versão 1.0 guardava a dica como sim/não e rodadas sem palavra parecida; palavras e categorias também podem sair do jogo.
    if (typeof settings.hint === 'boolean') settings.hint = settings.hint ? 'category' : 'none'
    const { round } = saved
    const stale = round && !similarWords(round.categoryId, round.word).includes(round.similar)
    return { ...fresh, ...saved, version: fresh.version, settings, ...(stale && { phase: 'home', round: null }) }
  } catch {
    return fresh
  }
}

export function saveState(state: State) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    // Armazenamento bloqueado (aba anônima): o jogo segue sem salvar.
  }
}
