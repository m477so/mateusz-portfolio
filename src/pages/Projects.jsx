import { useState } from 'react'
import Page from './Page.jsx'
import RunButton from '../components/RunButton.jsx'
import { projects } from '../data.js'

export default function Projects({ onRun }) {
  const [open, setOpen] = useState(null)
  return (
    <Page kind="Jobs" title="Projects">
      <p className="lead">Engineering work drawn from my experience, presented as completed jobs.</p>
      <div className="grid2">
        {projects.map((p) => {
          const isOpen = open === p.slug
          const id = `proj-${p.slug}`
          return (
            <article className="card hover" key={p.slug}>
              <div className="card-title">
                <h2>{p.name}</h2>
                <span className="status run">Complete</span>
              </div>
              <div className="metric"><strong>{p.metric}</strong><span>{p.metricLabel}</span></div>
              <p className="muted">{p.description}</p>
              <ul className="tags">{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>
              <button className="link-btn" aria-expanded={isOpen} aria-controls={id} onClick={() => setOpen(isOpen ? null : p.slug)}>
                {isOpen ? 'Hide details' : 'Workflow & impact'} <span className={`chev ${isOpen ? 'open' : ''}`} aria-hidden="true">⌄</span>
              </button>
              <div id={id} className={`collapse ${isOpen ? 'open' : ''}`}>
                <div>
                  <ol className="flow" aria-label="Workflow">{p.flow.map((f) => <li key={f}>{f}</li>)}</ol>
                  <p><b>Business value:</b> {p.value}</p>
                  <p><b>Challenge:</b> {p.challenge}</p>
                  <RunButton cmd={`kubectl describe project ${p.slug}`} onRun={onRun} />
                </div>
              </div>
            </article>
          )
        })}
        <article className="card placeholder">
          <h2>Open-source &amp; personal projects</h2>
          <p className="muted">Placeholder: public repositories and side projects will be showcased here.</p>
        </article>
      </div>
    </Page>
  )
}
