import Page from './Page.jsx'
import RunButton from '../components/RunButton.jsx'
import { certifications, education } from '../data.js'

export default function Credentials({ onRun }) {
  return (
    <Page kind="Certificates" title="Certifications & education">
      <div className="grid2">
        {certifications.map((c) => (
          <article className="card hover cert" key={c.name}>
            <span className="badge" aria-hidden="true">{c.short}</span>
            <div>
              <h3>{c.name}</h3>
              <p className="muted">{c.issuer}</p>
            </div>
            <span className="status run">Issued</span>
          </article>
        ))}
      </div>
      <RunButton cmd="kubectl get certs" onRun={onRun} />
      <h2 className="h2">Education</h2>
      <div className="grid2">
        {education.map((e) => (
          <article className="card" key={e.school}>
            <h3>{e.name}</h3>
            <p className="muted">{e.school}</p>
          </article>
        ))}
      </div>
    </Page>
  )
}
