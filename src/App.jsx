import { useCallback, useEffect, useState } from 'react'
import Sidebar from './components/Sidebar.jsx'
import Terminal from './components/Terminal.jsx'
import Overview from './pages/Overview.jsx'
import Skills from './pages/Skills.jsx'
import Experience from './pages/Experience.jsx'
import Credentials from './pages/Credentials.jsx'
import Contact from './pages/Contact.jsx'
import { navLinks, profile } from './data.js'

const PAGES = { overview: Overview, skills: Skills, experience: Experience, credentials: Credentials, contact: Contact }

const readRoute = () => {
  const id = window.location.hash.replace(/^#\/?/, '').split('/')[0]
  return PAGES[id] ? id : 'overview'
}

export default function App() {
  const [page, setPage] = useState(readRoute)
  const [theme, setTheme] = useState(() => document.documentElement.getAttribute('data-theme') || 'dark')
  const [menu, setMenu] = useState(false)
  const [termOpen, setTermOpen] = useState(false)
  const [termMax, setTermMax] = useState(false)
  const [request, setRequest] = useState(null)

  useEffect(() => {
    const onHash = () => setPage(readRoute())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => {
    const meta = navLinks.find((n) => n.id === page)
    document.title = `${meta?.label || 'Overview'} | ${profile.name}: DevOps & Cloud Engineer`
    document.getElementById('content')?.scrollTo(0, 0)
  }, [page])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try { localStorage.setItem('theme', theme) } catch { /* storage unavailable */ }
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0b1220' : '#f4f6fb')
  }, [theme])

  useEffect(() => {
    const onKey = (e) => {
      if (e.ctrlKey && (e.key === '`' || e.code === 'Backquote')) { e.preventDefault(); setTermOpen((o) => !o) }
      if (e.key === 'Escape') setMenu(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const navigate = useCallback((p) => { window.location.hash = `#/${p}` }, [])
  const closeTerm = useCallback(() => setTermOpen(false), [])
  const runCmd = useCallback((cmd) => { setTermOpen(true); setRequest({ id: Date.now() + Math.random(), cmd }) }, [])

  const Page = PAGES[page]
  const current = navLinks.find((n) => n.id === page)

  return (
    <div className="app">
      <a className="skip" href="#content">Skip to content</a>
      <Sidebar page={page} open={menu} onClose={() => setMenu(false)} termOpen={termOpen} onToggleTerm={() => setTermOpen((o) => !o)} />
      <div className="main">
        <header className="topbar">
          <button className="icon-btn menu-btn" aria-label="Open navigation" aria-expanded={menu} aria-controls="primary-nav" onClick={() => setMenu(true)}>☰</button>
          <div className="crumbs" aria-label="Breadcrumb">
            <span>prod-aws-eks</span><i>/</i><span>{current?.kind.toLowerCase()}</span><i>/</i><b>{current?.id}</b>
          </div>
          <div className="top-actions">
            <button className="icon-btn" onClick={() => setTermOpen((o) => !o)} aria-label="Toggle terminal" aria-pressed={termOpen} title="Terminal (Ctrl+`)">›_</button>
            <button className="icon-btn" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`} title="Toggle theme">
              {theme === 'dark' ? '☀' : '☾'}
            </button>
          </div>
        </header>
        <main id="content" className="content" tabIndex={-1}>
          <Page key={page} onRun={runCmd} onOpenTerm={() => setTermOpen(true)} />
        </main>
        <Terminal
          open={termOpen}
          maximized={termMax}
          onClose={closeTerm}
          onToggleMax={() => setTermMax((m) => !m)}
          request={request}
          activePage={page}
          onNavigate={navigate}
          onTheme={setTheme}
        />
      </div>
    </div>
  )
}
