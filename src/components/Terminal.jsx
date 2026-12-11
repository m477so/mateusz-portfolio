import { useCallback, useEffect, useRef, useState } from 'react'
import { run, COMPLETIONS, SUGGESTIONS } from '../terminal/commands.js'

const WELCOME = [
  { k: 'out', t: 'Welcome to the mateusz-sojka portfolio shell (simulation).', c: 'ok' },
  { k: 'out', t: 'Try: kubectl get nodes   ·   type help for commands   ·   Tab to autocomplete', c: 'dim' },
]
const STATUS_RE = /\b(Running|Completed|Complete|Issued|Active|Ready)\b/g

function Colorized({ text }) {
  const parts = text.split(STATUS_RE)
  return parts.map((p, i) => (i % 2 ? <span key={i} className="ok">{p}</span> : p))
}

function TypedOutput({ text }) {
  const [shown, setShown] = useState('')
  useEffect(() => {
    const reduce = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : false
    if (reduce || text.length > 260) { setShown(text); return undefined }
    setShown('')
    let cursor = 0
    const timer = window.setInterval(() => {
      cursor = Math.min(text.length, cursor + Math.max(1, Math.ceil(text.length / 100)))
      setShown(text.slice(0, cursor))
      if (cursor >= text.length) window.clearInterval(timer)
    }, 8)
    return () => window.clearInterval(timer)
  }, [text])
  return <Colorized text={shown} />
}

export default function Terminal({ open, maximized, onClose, onToggleMax, request, activePage, onNavigate, onTheme }) {
  const [lines, setLines] = useState(WELCOME)
  const [input, setInput] = useState('')
  const [history, setHistory] = useState([])
  const [idx, setIdx] = useState(-1)
  const inputRef = useRef(null)
  const bodyRef = useRef(null)
  const lastReq = useRef(0)

  const exec = useCallback((raw) => {
    const res = run(raw, { history, activePage })
    const act = res.action
    setLines((prev) => {
      if (act?.type === 'clear') return []
      return [...prev, { k: 'cmd', t: raw }, ...res.lines.map((l) => ({ k: 'out', ...l }))]
    })
    if (raw.trim()) setHistory((h) => [...h, raw.trim()])
    setIdx(-1)
    if (act?.type === 'navigate') onNavigate(act.page)
    if (act?.type === 'theme') onTheme(act.mode)
    if (act?.type === 'close') onClose()
  }, [history, activePage, onNavigate, onTheme, onClose])

  // Commands sent from the page ("Run in terminal" buttons)
  useEffect(() => {
    if (request && request.id !== lastReq.current) {
      lastReq.current = request.id
      exec(request.cmd)
    }
  }, [request, exec])

  useEffect(() => {
    if (open) inputRef.current?.focus({ preventScroll: true })
  }, [open, request])

  useEffect(() => {
    const el = bodyRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [lines, open])

  const copyCommand = async () => {
    const value = input.trim() || SUGGESTIONS[0]
    try { await navigator.clipboard.writeText(value) } catch { setLines((prev) => [...prev, { k: 'out', t: 'Clipboard access unavailable in this browser.', c: 'dim' }]) }
  }

  const onKeyDown = (e) => {
    if (e.key === 'Enter') {
      exec(input)
      setInput('')
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (!history.length) return
      const n = idx < 0 ? history.length - 1 : Math.max(0, idx - 1)
      setIdx(n)
      setInput(history[n])
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (idx < 0) return
      const n = idx + 1
      if (n >= history.length) { setIdx(-1); setInput('') } else { setIdx(n); setInput(history[n]) }
    } else if (e.key === 'Tab') {
      e.preventDefault()
      const v = input.replace(/^k\s/, 'kubectl ')
      if (!v) return
      const m = COMPLETIONS.filter((c) => c.startsWith(v))
      if (m.length === 1) setInput(m[0])
      else if (m.length > 1) {
        let p = m[0]
        for (const c of m) while (!c.startsWith(p)) p = p.slice(0, -1)
        setInput(p)
        setLines((l) => [...l, { k: 'out', t: m.slice(0, 12).join('\n'), c: 'dim' }])
      }
    } else if (e.key === 'l' && e.ctrlKey) {
      e.preventDefault()
      setLines([])
    } else if (e.key === 'Escape') {
      onClose()
    }
  }

  return (
    <section
      id="terminal"
      className={`term ${open ? 'open' : ''} ${maximized ? 'max' : ''}`}
      aria-label="kubectl terminal"
      aria-hidden={!open}
      onClick={(e) => { if (!window.getSelection()?.toString() && e.target.tagName !== 'BUTTON') inputRef.current?.focus() }}
    >
      <div className="term-head">
        <span className="term-title"><i /><i /><i /> mateusz@portfolio — kubectl simulation</span>
        <span className="term-btns">
          <button onClick={copyCommand} aria-label="Copy command" title="Copy current command" tabIndex={open ? 0 : -1}>⧉</button>
          <button onClick={onToggleMax} aria-label={maximized ? 'Restore terminal size' : 'Maximize terminal'} tabIndex={open ? 0 : -1}>{maximized ? '⤓' : '⤢'}</button>
          <button onClick={onClose} aria-label="Close terminal" tabIndex={open ? 0 : -1}>✕</button>
        </span>
      </div>
      <div className="term-body" ref={bodyRef} role="log" aria-live="polite">
        {lines.map((l, i) =>
          l.k === 'cmd' ? (
            <div key={i} className="t-line"><span className="prompt">mateusz@portfolio:~$</span> {l.t}</div>
          ) : (
            <div key={i} className={`t-line out ${l.c || ''}`}><TypedOutput text={l.t} /></div>
          ),
        )}
        <div className="t-line input-row">
          <label htmlFor="term-input" className="prompt">mateusz@portfolio:~$</label>
          <input
            id="term-input"
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            tabIndex={open ? 0 : -1}
          />
        </div>
      </div>
      <div className="term-chips" aria-label="Suggested commands">
        {SUGGESTIONS.map((s) => (
          <button key={s} onClick={() => exec(s)} tabIndex={open ? 0 : -1}>{s}</button>
        ))}
      </div>
    </section>
  )
}
