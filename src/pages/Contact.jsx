import Page from './Page.jsx'
import { profile } from '../data.js'

export default function Contact() {
  const { email, linkedin, github } = profile
  return (
    <Page kind="Ingress" title="Contact">
      <div className="card contact">
        <p className="lead">Interested in cloud, platform or DevOps work? I’d be glad to hear from you.</p>
        <div className="cta">
          {email && <a className="btn primary" href={`mailto:${email}?subject=Hello%20Mateusz`}>Get in touch</a>}
          {linkedin && <a className="btn" href={linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>}
          {github && <a className="btn" href={github} target="_blank" rel="noopener noreferrer">GitHub</a>}
        </div>
      </div>
    </Page>
  )
}
