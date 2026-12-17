import { useCallback, useEffect, useRef, useState } from 'react'
import { conversation, profile } from '../content'

type RowState = 'hidden' | 'typing' | 'shown'
type Receipt = 'sent' | 'delivered' | 'read'

type Frame = { rows: RowState[]; receipts: Receipt[] }

const finalFrame = (): Frame => ({
  rows: conversation.map(() => 'shown'),
  receipts: conversation.map(() => 'read'),
})

const emptyFrame = (): Frame => ({
  rows: conversation.map(() => 'hidden'),
  receipts: conversation.map(() => 'sent'),
})

// Builds the timed steps of the conversation: visitor message lands, gets delivered,
// gets read when Gokul starts typing, then his reply appears.
function buildSteps() {
  const steps: { at: number; apply: (f: Frame) => void }[] = []
  let t = 500
  conversation.forEach((msg, i) => {
    if (msg.from === 'visitor') {
      steps.push({ at: t, apply: (f) => { f.rows[i] = 'shown'; f.receipts[i] = 'sent' } })
      steps.push({ at: t + 350, apply: (f) => { f.receipts[i] = 'delivered' } })
      t += 800
    } else {
      const prev = i - 1
      steps.push({ at: t, apply: (f) => { if (prev >= 0) f.receipts[prev] = 'read'; f.rows[i] = 'typing' } })
      t += 900 + Math.min(msg.text.length * 9, 900)
      steps.push({ at: t, apply: (f) => { f.rows[i] = 'shown' } })
      t += 900
    }
  })
  return steps
}

function Ticks({ state }: { state: Receipt }) {
  const label = state === 'read' ? 'Read' : state === 'delivered' ? 'Delivered' : 'Sent'
  return (
    <svg className={`ticks ticks--${state}`} viewBox="0 0 18 11" width="18" height="11" role="img" aria-label={label}>
      <path d="M1 5.5 4.5 9 11 1.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      {state !== 'sent' && (
        <path d="M7.5 9 14 1.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      )}
    </svg>
  )
}

export default function Chat() {
  const reduceMotion =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const [frame, setFrame] = useState<Frame>(reduceMotion ? finalFrame : emptyFrame)
  const [done, setDone] = useState(reduceMotion)
  const timers = useRef<number[]>([])

  // Only schedules timers; state changes happen inside the timer callbacks.
  const schedule = useCallback(() => {
    timers.current.forEach(clearTimeout)
    timers.current.length = 0
    const steps = buildSteps()
    steps.forEach((step, idx) => {
      timers.current.push(
        window.setTimeout(() => {
          setFrame((prev) => {
            const next = { rows: [...prev.rows], receipts: [...prev.receipts] }
            step.apply(next)
            return next
          })
          if (idx === steps.length - 1) setDone(true)
        }, step.at),
      )
    })
  }, [])

  const replay = () => {
    setDone(false)
    setFrame(emptyFrame())
    schedule()
  }

  useEffect(() => {
    if (!reduceMotion) schedule()
    const pending = timers.current
    return () => pending.forEach(clearTimeout)
  }, [schedule, reduceMotion])

  return (
    <figure className="chat" aria-label={`A short conversation with ${profile.name}`}>
      <header className="chat__head">
        <span className="chat__avatar" aria-hidden="true">GS</span>
        <span className="chat__who">
          <strong>{profile.name}</strong>
          <span className="chat__status">
            <span className="chat__dot" aria-hidden="true" /> Online
          </span>
        </span>
      </header>

      <ol className="chat__body">
        {conversation.map((msg, i) => {
          const state = frame.rows[i]
          return (
            <li key={i} className={`chat__row chat__row--${msg.from} is-${state}`} aria-hidden={state === 'hidden'}>
              {state === 'typing' && (
                <span className="chat__typing" aria-hidden="true">
                  <i /><i /><i />
                </span>
              )}
              <p className="chat__bubble">
                <span className="visually-hidden">{msg.from === 'visitor' ? 'You: ' : 'Gokul: '}</span>
                {msg.text}
                {msg.from === 'visitor' && <Ticks state={frame.receipts[i]} />}
              </p>
            </li>
          )
        })}
      </ol>

      <footer className="chat__foot">
        <span className="chat__lock">
          <svg viewBox="0 0 12 14" width="11" height="13" aria-hidden="true">
            <rect x="1" y="6" width="10" height="7.5" rx="1.5" fill="currentColor" />
            <path d="M3.25 6V4.25a2.75 2.75 0 0 1 5.5 0V6" fill="none" stroke="currentColor" strokeWidth="1.5" />
          </svg>
          End-to-end encrypted, like the chat I built for Contato
        </span>
        {done && !reduceMotion && (
          <button type="button" className="chat__replay" onClick={replay}>
            Replay
          </button>
        )}
      </footer>
    </figure>
  )
}
