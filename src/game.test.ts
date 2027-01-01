import { describe, expect, it, vi } from 'vitest'
import {
  createRound, displayName, drawWord, initialState, loadState, maxImpostors, reducer, timeLeft,
  type Action, type State,
} from './game'
import { CATEGORIES, similarWords } from './words'

const setup = (players: number, patch: Partial<State['settings']> = {}): State => {
  const s = initialState()
  return {
    ...s,
    settings: { ...s.settings, categories: CATEGORIES.map((c) => c.id), players: Array.from({ length: players }, (_, i) => ({ id: `p${i}`, name: '' })), ...patch },
  }
}
const run = (state: State, ...actions: Action[]) => actions.reduce(reducer, state)
const start = (state: State) => run(state, { type: 'start', ...createRound(state.settings, state.used) })

describe('palavras', () => {
  it('não tem palavra repetida nem vazia dentro da categoria', () => {
    for (const c of CATEGORIES) {
      expect(new Set(c.words.map((w) => w.toLowerCase())).size, c.name).toBe(c.words.length)
      expect(c.words.every((w) => w.length > 0)).toBe(true)
      expect(c.words.length, c.name).toBeGreaterThanOrEqual(100)
    }
  })

  it('toda palavra tem uma parecida para servir de dica', () => {
    for (const c of CATEGORIES)
      for (const w of c.words) {
        const near = similarWords(c.id, w)
        expect(near.length, `${c.name}: ${w}`).toBeGreaterThan(0)
        expect(near).not.toContain(w)
      }
  })

  it('não repete até esgotar a categoria e depois recomeça', () => {
    const size = CATEGORIES[0].words.length
    let used: string[] = ['bichos:Gato']
    const seen = new Set<string>()
    for (let i = 0; i < size; i++) {
      const d = drawWord(['comida'], used)
      seen.add(d.word)
      used = d.used
    }
    expect(seen.size).toBe(size)
    expect(drawWord(['comida'], used).used).toHaveLength(2)
  })
})

describe('sorteio', () => {
  it('limita impostores pelo número de jogadores', () => {
    expect([3, 4, 5, 6, 7, 16].map(maxImpostors)).toEqual([1, 1, 2, 2, 3, 3])
    expect(run(setup(7, { impostors: 3 }), { type: 'settings', patch: { players: setup(3).settings.players } }).settings.impostors).toBe(1)
  })

  it('sorteia impostores distintos e distribui por todos os lugares', () => {
    const counts: Record<string, number> = {}
    for (let i = 0; i < 3000; i++) {
      const { round } = createRound(setup(6, { impostors: 2 }).settings, [])
      expect(new Set(round.impostorIds).size).toBe(2)
      for (const id of round.impostorIds) counts[id] = (counts[id] ?? 0) + 1
    }
    for (let i = 0; i < 6; i++) expect(counts[`p${i}`]).toBeGreaterThan(800)
  })
})

describe('estado salvo', () => {
  const load = (saved: unknown) => {
    vi.stubGlobal('localStorage', { getItem: () => JSON.stringify(saved) })
    return loadState()
  }

  it('converte a dica antiga e descarta rodada sem palavra parecida', () => {
    const old = start(setup(4))
    const { similar: _, ...round } = old.round!
    const s = load({ ...old, round, settings: { ...old.settings, hint: false } })
    expect([s.phase, s.round, s.settings.hint]).toEqual(['home', null, 'none'])
    expect(s.settings.players).toHaveLength(4)
  })

  it('começa sem categorias e limpa a seleção padrão antiga só uma vez', () => {
    expect(initialState().settings.categories).toEqual([])
    const ids = CATEGORIES.map((c) => c.id)
    const s = setup(4)
    const from = (categories: string[], extra: object) => load({ ...s, ...extra, settings: { ...s.settings, categories } }).settings.categories
    expect(from(ids.slice(0, 12), { version: undefined })).toEqual([])
    expect(from(ids, { version: undefined, known: 24 })).toEqual([])
    // 'acoes' saiu do jogo e ainda aparece em saves antigos.
    expect(from([...ids.slice(0, 23), 'acoes'], { version: undefined, known: 24 })).toEqual([])
    expect(from(['acoes', 'terror'], {})).toEqual(['terror'])
    expect(from(ids.slice(0, 3), { version: undefined, known: 24 })).toEqual(ids.slice(0, 3))
    expect(from(ids, {})).toEqual(ids)
  })

  it('retoma a rodada em andamento', () => {
    const now = start(setup(4, { hint: 'similar' }))
    expect(load(now)).toEqual(now)
  })
})

describe('partida', () => {
  it('passa por todos os jogadores antes da conversa', () => {
    let s = start(setup(3))
    s = run(s, { type: 'dealNext' }, { type: 'dealNext' })
    expect(s.phase).toBe('deal')
    expect(run(s, { type: 'dealNext' }).phase).toBe('ready')
  })

  it('pausa, retoma e soma tempo sem perder segundos', () => {
    let s = run(start(setup(4, { seconds: 60 })), { type: 'talk', now: 1000 })
    expect(timeLeft(s.round!, 11_000)).toBe(50_000)
    s = run(s, { type: 'pause', now: 11_000 })
    expect(timeLeft(s.round!, 99_000)).toBe(50_000)
    s = run(s, { type: 'addTime', ms: 30_000 }, { type: 'resume', now: 100_000 })
    expect(timeLeft(s.round!, 100_000)).toBe(80_000)
    expect(timeLeft(s.round!, 999_000)).toBe(0)
  })

  it('sem limite não liga o relógio', () => {
    expect(run(start(setup(4, { seconds: 0 })), { type: 'talk', now: 5 }).round!.endsAt).toBeNull()
  })

  it('impostor pego que erra a palavra dá ponto aos inocentes', () => {
    let s = start(setup(4))
    const [impostor] = s.round!.impostorIds
    s = run(s, { type: 'accuse', ids: [impostor] }, { type: 'revealed' })
    expect(s.phase).toBe('guess')
    s = run(s, { type: 'guess', correct: false }, { type: 'guess', correct: false })
    expect(s.round!.outcome).toBe('innocents')
    expect(s.scores[impostor]).toBe(0)
    expect(Object.values(s.scores).reduce((a, b) => a + b)).toBe(3)
  })

  it('impostor pego que acerta vence com 1 ponto', () => {
    let s = start(setup(4))
    const [impostor] = s.round!.impostorIds
    s = run(s, { type: 'accuse', ids: [impostor] }, { type: 'revealed' }, { type: 'guess', correct: true })
    expect(s.round!.outcome).toBe('guessed')
    expect(s.scores[impostor]).toBe(1)
  })

  it('com dois impostores, deixar um escapar dá a vitória aos dois', () => {
    let s = start(setup(5, { impostors: 2 }))
    const [a, b] = s.round!.impostorIds
    const innocent = s.settings.players.find((p) => p.id !== a && p.id !== b)!.id
    s = run(s, { type: 'accuse', ids: [a, innocent] }, { type: 'revealed' })
    expect(s.round!.outcome).toBe('escaped')
    expect([s.scores[a], s.scores[b], s.scores[innocent]]).toEqual([2, 2, 0])
  })

  it('usa a posição quando o nome está vazio', () => {
    expect(displayName(setup(3).settings.players, 'p1')).toBe('Jogador 2')
  })
})
