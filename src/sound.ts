// Efeitos sintetizados na hora: nada para baixar e funciona offline.
let ctx: AudioContext | null = null
let enabled = true

export const setSoundEnabled = (on: boolean) => {
  enabled = on
}

function audio() {
  if (!enabled) return null
  ctx ??= new AudioContext()
  if (ctx.state === 'suspended') void ctx.resume()
  return ctx
}

function tone(freq: number, at: number, length: number, type: OscillatorType = 'triangle', gain = 0.16, slideTo?: number) {
  const a = audio()
  if (!a) return
  const t = a.currentTime + at
  const osc = a.createOscillator()
  const vol = a.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(freq, t)
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + length)
  vol.gain.setValueAtTime(0.0001, t)
  vol.gain.exponentialRampToValueAtTime(gain, t + 0.012)
  vol.gain.exponentialRampToValueAtTime(0.0001, t + length)
  osc.connect(vol).connect(a.destination)
  osc.start(t)
  osc.stop(t + length + 0.02)
}

const buzz = (pattern: number | number[]) => {
  if (enabled) navigator.vibrate?.(pattern)
}

export const sfx = {
  tap: () => tone(320, 0, 0.07, 'triangle', 0.1),
  // Igual para todos: o som não pode entregar quem é o impostor.
  open: () => {
    tone(140, 0, 0.22, 'sine', 0.18, 420)
    buzz(12)
  },
  warn: () => {
    tone(196, 0, 0.14, 'square', 0.07)
    tone(147, 0.13, 0.22, 'square', 0.07)
    buzz([50, 50, 50])
  },
  tick: () => {
    tone(900, 0, 0.05, 'square', 0.05)
    buzz(15)
  },
  timeUp: () => {
    ;[0, 0.22, 0.44].forEach((at) => tone(620, at, 0.17, 'sawtooth', 0.12))
    buzz([200, 80, 200, 80, 300])
  },
  heartbeat: () => {
    tone(62, 0, 0.16, 'sine', 0.5, 42)
    tone(56, 0.2, 0.18, 'sine', 0.38, 38)
    buzz([35, 130, 25])
  },
  impostor: () => {
    tone(110, 0, 0.9, 'sawtooth', 0.16, 46)
    tone(165, 0.02, 0.8, 'square', 0.07, 69)
    buzz([60, 40, 260])
  },
  innocent: () => {
    tone(330, 0, 0.2, 'triangle', 0.16)
    tone(262, 0.18, 0.4, 'triangle', 0.16)
    buzz(80)
  },
  win: () => [392, 494, 587, 784].forEach((f, i) => tone(f, i * 0.11, 0.3, 'triangle', 0.16)),
  lose: () => [220, 208, 196, 147].forEach((f, i) => tone(f, i * 0.16, 0.34, 'sawtooth', 0.09)),
}
