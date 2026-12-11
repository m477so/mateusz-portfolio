import { navLinks, profile } from '../data.js'

export default function Sidebar({ page, open, onClose, termOpen, onToggleTerm }) {
  return (
    <>
      <div className={`scrim ${open ? 'show' : ''}`} onClick={onClose} aria-hidden="true" />
      <aside className={`sidebar ${open ? 'open' : ''}`} aria-label="Sidebar">
        <a href="#/overview" className="brand" onClick={onClose}>
          <span className="brand-mark">⎈</span>
          <span>
            <b>{profile.name.toLowerCase().replace(' ', '-')}</b>
            <small>prod-aws-eks</small>
          </span>
        </a>
        <p className="side-label">Namespaces</p>
        <nav id="primary-nav" aria-label="Primary">
          {navLinks.map((l) => (
            <a
              key={l.id}
              href={`#/${l.id}`}
              className={page === l.id ? 'active' : ''}
              aria-current={page === l.id ? 'page' : undefined}
              onClick={onClose}
            >
              <span className="ico" aria-hidden="true">{l.icon}</span>
              <span className="lbl">{l.label}</span>
              <small>{l.kind}</small>
            </a>
          ))}
        </nav>
        <p className="side-label">Tools</p>
        <button
          className={`term-launch ${termOpen ? 'active' : ''}`}
          onClick={() => { onToggleTerm(); onClose() }}
          aria-expanded={termOpen}
          aria-controls="terminal"
        >
          <span className="ico" aria-hidden="true">›_</span>
          <span className="lbl">Terminal</span>
          <kbd>Ctrl+`</kbd>
        </button>
        <p className="side-foot">kubectl get portfolio<br /><span>© {new Date().getFullYear()} {profile.name}</span></p>
      </aside>
    </>
  )
}
