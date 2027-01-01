import { motion } from 'motion/react'
import {
  useEffect, useMemo, useRef, useState,
  type ButtonHTMLAttributes, type CSSProperties, type PointerEvent, type ReactNode,
} from 'react'
import { categoryById } from './words'
import type { Hint, Round } from './game'
import { sfx } from './sound'

/** Corpo de letra que cabe na largura do contêiner sem quebrar palavras. */
export const fit = (text: string, max: number): CSSProperties => {
  const longest = Math.max(...text.split(/[\s-]/).map((w) => w.length), 4)
  return { fontSize: `min(${max}cqw, ${(112 / longest).toFixed(2)}cqw)` }
}

export const clock = (ms: number) => {
  const s = Math.ceil(ms / 1000)
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'main' | 'ghost' | 'ink' }

export function Button({ variant = 'main', className = '', onClick, ...rest }: ButtonProps) {
  return (
    <button
      type="button"
      className={`btn btn-${variant} ${className}`}
      onClick={(e) => {
        sfx.tap()
        onClick?.(e)
      }}
      {...rest}
    />
  )
}

export function Screen({ className = '', children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null)
  // Leva o foco para a tela nova, para leitores de tela e teclado.
  useEffect(() => ref.current?.focus({ preventScroll: true }), [])
  return (
    <motion.main
      ref={ref}
      tabIndex={-1}
      className={`screen ${className}`}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, transition: { duration: 0.12 } }}
      transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {children}
    </motion.main>
  )
}

export function Sheet({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current!
    if (!dialog.open) dialog.showModal()
    // Foco na folha, não no primeiro botão: nenhuma opção aparece pré-escolhida.
    dialog.querySelector<HTMLElement>('.sheet-body')?.focus()
    return () => dialog.close()
  }, [])
  return (
    <dialog
      ref={ref}
      className="sheet"
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => e.target === ref.current && onClose()}
    >
      <div className="sheet-body" tabIndex={-1}>
        <h2>{title}</h2>
        {children}
      </div>
    </dialog>
  )
}

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVXZÃÇÉ'
const noise = (length: number) => Array.from({ length }, () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)]).join('')

/** Embaralha as letras e assenta no texto final quando `active` liga. */
function useDecoded(text: string, active: boolean) {
  const [shown, setShown] = useState(text)
  useEffect(() => {
    if (!active || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(text)
      return
    }
    const began = performance.now()
    const id = setInterval(() => {
      const settled = Math.floor(((performance.now() - began) / 420) * text.length)
      setShown([...text].map((ch, i) => (i < settled || !/\p{L}/u.test(ch) ? ch : noise(1))).join(''))
      if (settled >= text.length) clearInterval(id)
    }, 45)
    return () => clearInterval(id)
  }, [text, active])
  return shown
}

interface SecretCardProps {
  round: Round
  playerId: string
  hint: Hint
  onSeen?: () => void
}

/** Carta coberta de letras embaralhadas; segurar abre uma lente a partir do dedo. */
export function SecretCard({ round, playerId, hint, onSeen }: SecretCardProps) {
  const [open, setOpen] = useState(false)
  const [origin, setOrigin] = useState({ x: 50, y: 60 })
  const field = useMemo(() => noise(420), [])
  const impostor = round.impostorIds.includes(playerId)
  const secret = impostor ? 'Impostor' : round.word
  const decoded = useDecoded(secret, open)
  const category = `Categoria: ${categoryById(round.categoryId)?.name}`
  const impostorHint = { none: 'Finja que sabe a palavra', category, similar: `Parecida com: ${round.similar}` }[hint]

  const show = () => {
    if (open) return
    setOpen(true)
    sfx.open()
  }
  const hide = () => setOpen(false)

  useEffect(() => {
    if (!open) return
    const seen = setTimeout(() => onSeen?.(), 450)
    window.addEventListener('blur', hide)
    document.addEventListener('visibilitychange', hide)
    return () => {
      clearTimeout(seen)
      window.removeEventListener('blur', hide)
      document.removeEventListener('visibilitychange', hide)
    }
  }, [open, onSeen])

  const press = (e: PointerEvent<HTMLButtonElement>) => {
    const box = e.currentTarget.getBoundingClientRect()
    setOrigin({ x: ((e.clientX - box.left) / box.width) * 100, y: ((e.clientY - box.top) / box.height) * 100 })
    e.currentTarget.setPointerCapture(e.pointerId)
    show()
  }

  return (
    <button
      type="button"
      className={`card ${open ? 'is-open' : ''}`}
      style={{ '--x': `${origin.x}%`, '--y': `${origin.y}%` } as CSSProperties}
      aria-label={open ? undefined : 'Segure para ver sua carta'}
      onPointerDown={press}
      onPointerUp={hide}
      onPointerCancel={hide}
      onLostPointerCapture={hide}
      onContextMenu={(e) => e.preventDefault()}
      onKeyDown={(e) => {
        if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault()
          show()
        }
      }}
      onKeyUp={hide}
      onBlur={hide}
    >
      <span className="card-noise" aria-hidden="true">{field}</span>
      <span className="card-cue" aria-hidden={open}>
        <FingerIcon />
        Segure para ver
      </span>
      <span className="card-secret" aria-hidden={!open} aria-live="polite">
        {/* As duas artes carregam sempre, para o tempo de abertura ser igual. */}
        <img src="/img/inocente.webp" alt="" hidden={impostor} draggable={false} />
        <img src="/img/impostor.webp" alt="" hidden={!impostor} draggable={false} />
        {!impostor && <span className="card-role">Você é inocente</span>}
        <span className="card-text">
          <small>{impostor ? 'Você é o' : 'A palavra é'}</small>
          <strong style={fit(secret, 13)}>{decoded}</strong>
          <small>{impostor ? impostorHint : category}</small>
        </span>
      </span>
    </button>
  )
}

function FingerIcon() {
  return (
    <svg viewBox="0 0 48 48" width="52" height="52" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
      <path d="M12 26c-1-9 4-16 12-16s13 7 12 16" />
      <path d="M18 30c-1-8 0-13 6-13s7 5 6 13c0 3-1 6-2 9" />
      <path d="M24 24c0 7-1 11-3 16" />
      <path d="M12 33c1 2 1 3 1 5" />
    </svg>
  )
}

/** Papel picado de gráfica: só na vitória dos inocentes. */
export function Confetti() {
  const bits = useMemo(
    () =>
      Array.from({ length: 34 }, (_, i) => ({
        left: Math.random() * 100,
        delay: Math.random() * 0.9,
        time: 2.2 + Math.random() * 1.8,
        turn: 200 + Math.random() * 700,
        size: 7 + Math.random() * 9,
        color: ['var(--bone)', 'var(--red)', 'var(--ink)'][i % 3],
      })),
    [],
  )
  return (
    <div className="confetti" aria-hidden="true">
      {bits.map((b, i) => (
        <i
          key={i}
          style={{
            left: `${b.left}%`, width: b.size, height: b.size * 1.7, background: b.color,
            animationDelay: `${b.delay}s`, animationDuration: `${b.time}s`, '--turn': `${b.turn}deg`,
          } as CSSProperties}
        />
      ))}
    </div>
  )
}
