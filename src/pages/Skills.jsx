import Page from './Page.jsx'
import RunButton from '../components/RunButton.jsx'
import { skills } from '../data.js'

export default function Skills({ onRun }) {
  return (
    <Page kind="Pods / skills" title="Skills">
      <p className="lead">A practical inventory of cloud platforms, tools and engineering skills. Labels describe experience areas rather than simulated workload health.</p>
      <div className="node-summary card">
        <div className="card-title"><h2>Engineering domains</h2><RunButton cmd="kubectl get pods -n skills" onRun={onRun} /></div>
        <div className="capability-grid">
          {[['Cloud', 'Multi-cloud platforms'], ['Automation', 'IaC · CI/CD · Scripting'], ['Containers', 'Kubernetes · Docker'], ['Reliability', 'Observability · FinOps']].map(([name, value]) => <div className="capability" key={name}><span className="dot" /><b>{name}</b><small>{value}</small></div>)}
        </div>
      </div>
      <div className="grid2">
        {skills.map((c) => <article className="card hover" key={c.id}>
          <div className="card-title"><h2><span className="chip-ico" aria-hidden="true">{c.icon}</span> {c.title}</h2><span className="namespace-label">ns/{c.id}</span></div>
          <p className="muted">{c.blurb}</p>
          <ul className="pods skill-list">{c.items.map((it) => <li key={it.name}><i className="skill-mark" /> <b>{it.name}</b><span className={`skill-label ${it.label.toLowerCase().replace(/\s+/g, '-')}`}>{it.label}</span></li>)}</ul>
          <RunButton cmd={`kubectl get pods -n ${c.id}`} onRun={onRun} />
        </article>)}
      </div>
    </Page>
  )
}
