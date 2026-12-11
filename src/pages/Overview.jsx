import Page from './Page.jsx'
import Counter from '../components/Counter.jsx'
import RunButton from '../components/RunButton.jsx'
import { profile, stats, experience } from '../data.js'

const principles = [
  ['Own the entire lifecycle', 'I take ownership from infrastructure architecture and implementation to deployment, monitoring and production operations. I believe reliable platforms are built through accountability at every stage.'],
  ['Automate and engineer for scale', 'I use Terraform, CI/CD, Bash and Python to eliminate repetitive tasks, standardize infrastructure and build repeatable automation. My goal is to reduce manual intervention and make engineering workflows more efficient.'],
  ['Build with purpose', 'I balance technical excellence with business priorities, choosing the right tools and architectures based on reliability, security, scalability and cost. Every engineering decision should deliver measurable value without introducing unnecessary complexity.'],
]

export default function Overview({ onRun }) {
  return (
    <Page kind="Namespace / overview" title={profile.name}>
      <p className="sub">{profile.title} · Cloud & Platform Infrastructure</p>
      <p className="lead">I'm a DevOps Engineer focused on reliable, secure and cost-efficient cloud platforms, infrastructure automation and scalable engineering workflows.</p>
      <div className="node-summary card">
        <div className="card-title"><h2>Cluster capabilities</h2><RunButton cmd="kubectl get nodes" onRun={onRun} /></div>
        <div className="capability-grid">
          {[['Cloud', 'AWS · GCP · Azure'], ['Automation', 'Terraform · CI/CD'], ['Containers', 'Kubernetes · Docker'], ['Reliability', 'Monitoring · FinOps']].map(([name, value]) => <div className="capability" key={name}><span className="dot" /><b>{name}</b><small>{value}</small></div>)}
        </div>
      </div>
      <div className="stat-grid">
        {stats.map((s) => <div className="card stat" key={s.label}><strong><Counter value={s.value} suffix={s.suffix} /></strong><span>{s.label}</span></div>)}
      </div>
      <div className="card">
        <div className="card-title"><h2>Workloads</h2><RunButton cmd="kubectl get deployments" onRun={onRun} /></div>
        <div className="tbl-wrap"><table className="tbl"><thead><tr><th>Name</th><th>Status</th><th>Period</th><th>Role</th></tr></thead><tbody>
          {experience.map((e) => <tr key={e.slug}><td><a href="#/experience">{e.slug}</a></td><td><span className="status">Completed</span></td><td className="mono">{e.period}</td><td>{e.role}</td></tr>)}
        </tbody></table></div>
      </div>
      <h2 className="h2">About</h2>
      <div className="card prose">
        <p>I'm a DevOps Engineer with extensive experience designing, building and maintaining cloud infrastructure, primarily on AWS, with additional exposure to GCP and Azure. I focus on building reliable, secure and cost-efficient platforms, driving automation, improving deployment processes and making infrastructure scalable and maintainable.</p>
        <p>At Finova, I worked on cloud infrastructure and DevOps initiatives supporting modern, distributed applications. My responsibilities included developing infrastructure automation, supporting microservices architectures and implementing event-driven solutions using AWS services. I focused on reducing manual operational overhead, improving system reliability and streamlining infrastructure management through Infrastructure as Code, CI/CD and cloud-native technologies.</p>
        <p>My professional journey began in software analysis and testing at Sopra Steria Banking, progressed through 24/7 platform operations at PrePay Solutions, and evolved into DevOps and cloud engineering at Finova. This background gives me a strong understanding of the entire software lifecycle, from quality assurance and production operations to infrastructure automation and modern cloud platforms. I'm comfortable troubleshooting complex production environments, working with legacy systems and supporting Kubernetes-based architectures.</p>
        <p>Beyond hands-on engineering, I enjoy sharing knowledge and helping others grow. I've mentored a junior DevOps engineer through onboarding, code reviews and incident response, while promoting clear technical documentation, collaboration and knowledge sharing.</p>
      </div>
      <div className="grid3">{principles.map(([t, d], i) => <div className="card" key={t}><span className="num">0{i + 1}</span><h3>{t}</h3><p className="muted">{d}</p></div>)}</div>
    </Page>
  )
}
