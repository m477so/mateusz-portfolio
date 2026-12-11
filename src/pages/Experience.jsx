import { useState } from 'react'
import Page from './Page.jsx'
import RunButton from '../components/RunButton.jsx'
import { experience } from '../data.js'

const achievements = [
  ['30% reduction in AWS costs', 'Optimized cloud resource utilization and automated infrastructure scheduling.'],
  ['Accelerated release cycles', 'Engineered automated release pipelines to streamline software delivery.'],
  ['On-demand developer environments', 'Built CI/CD workflows allowing developers to provision fully configured test environments within minutes, reducing manual setup and improving delivery speed.'],
]

export default function Experience({ onRun }) {
  const [open, setOpen] = useState(0)
  return (
    <Page kind="Deployments" title="Experience">
      <p className="lead">Career history across cloud engineering, platform operations and software analysis.</p>
      <section className="achievements">
        <div className="section-kicker">★ KEY ACHIEVEMENTS</div>
        <div className="grid3">{achievements.map(([title, description]) => <article className="card achievement" key={title}><h3>{title}</h3><p className="muted">{description}</p></article>)}</div>
      </section>
      <div className="rollout">
        {experience.map((job, i) => {
          const isOpen = open === i
          const id = `exp-${job.slug}`
          return <article className="card rev" key={job.slug}>
            <button className="rev-head" aria-expanded={isOpen} aria-controls={id} onClick={() => setOpen(isOpen ? -1 : i)}>
              <span className="revno">rev {experience.length - i}</span>
              <span className="grow"><b>{job.role}</b> <span className="at">@ {job.company}</span><small>{job.period}</small></span>
              <span className="status">{i === 0 ? 'Past role' : 'Previous role'}</span>
              <span className={`chev ${isOpen ? 'open' : ''}`} aria-hidden="true">⌄</span>
            </button>
            <p className="muted">{job.summary}</p>
            <ul className="tags">{job.tags.map((t) => <li key={t}>{t}</li>)}</ul>
            <div id={id} className={`collapse ${isOpen ? 'open' : ''}`}><div><ul className="bullets">{job.points.map((p) => <li key={p}>{p}</li>)}</ul><RunButton cmd={`kubectl describe deployment ${job.slug}`} onRun={onRun} /></div></div>
          </article>
        })}
      </div>
    </Page>
  )
}
