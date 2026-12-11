// Simulated, read-only portfolio shell. It never connects to a Kubernetes cluster.
import { profile, skills, experience, projects, certifications, education, navLinks } from '../data.js'

const L = (t = '', c) => ({ t, c })
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const PAGES = navLinks.map((n) => n.id)
const certSlug = (c) => c.short.toLowerCase().replace('+', '-plus')

function table(headers, rows) {
  if (!rows.length) return [L('(no resources found)', 'dim')]
  const widths = headers.map((h, i) => Math.max(h.length, ...rows.map((r) => String(r[i] ?? '').length)) + 2)
  const format = (row) => row.map((v, i) => String(v ?? '').padEnd(widths[i])).join('').trimEnd()
  return [L(format(headers), 'hd tr'), ...rows.map((r) => L(format(r), 'tr'))]
}
const findBy = (arr, q, ...keys) => {
  const s = (q || '').toLowerCase()
  return arr.find((x) => keys.some((k) => String(x[k] ?? '').toLowerCase() === s)) || arr.find((x) => keys.some((k) => String(x[k] ?? '').toLowerCase().includes(s)))
}
const pageResource = {
  overview: 'nodes', skills: 'skills', experience: 'experience', projects: 'projects', credentials: 'credentials', contact: 'contact',
}
const category = (id) => skills.find((s) => s.id === id)

const HELP = [
  L('Portfolio shell commands', 'hd'),
  L('  kubectl get nodes                         overview capability summary'),
  L('  kubectl get pods -n skills                skills inventory'),
  L('  kubectl rollout history deployment/career experience timeline'),
  L('  kubectl get deployments -n projects       project deployments'),
  L('  kubectl get secrets -n credentials        credential metadata only'),
  L('  kubectl get ingress -n contact            contact routes'),
  L('  kubectl get all -A                         all public portfolio resources'),
  L('  kubectl describe pod mateusz              portfolio profile details'),
  L('  kubectl get events                         portfolio activity summary'),
  L('  clear | help | open <page> | theme dark|light'),
  L('  k is an alias for kubectl · Tab completes · ↑/↓ browse history', 'dim'),
  L('This is a simulated portfolio terminal. No cluster operations are performed.', 'dim'),
]

function getSkills(namespace) {
  const groups = namespace && namespace !== 'skills' ? skills.filter((s) => s.id === namespace) : skills
  if (!groups.length) return [L(`No portfolio skill namespace named "${namespace}".`, 'err')]
  return table(['NAME', 'TYPE', 'EXPERIENCE', 'NAMESPACE'], groups.flatMap((g) => g.items.map((item) => [slug(item.name), 'technology', item.label, g.id])))
}
function getNodes() {
  return table(['NAME', 'STATUS', 'CAPABILITY', 'DETAILS'], [
    ['cloud-platforms', 'Available', 'Cloud', 'AWS primary · GCP/Azure exposure'],
    ['automation', 'Available', 'Automation', 'Terraform · CI/CD · Bash · Python'],
    ['containers', 'Available', 'Containers', 'Kubernetes · Docker · Helm'],
    ['reliability', 'Available', 'Reliability', 'Observability · FinOps · operations'],
  ])
}
function getExperience() {
  return table(['DEPLOYMENT', 'STATUS', 'PERIOD', 'ROLE'], experience.map((e) => [e.slug, 'Previous role', e.period, e.role]))
}
function getProjects() {
  return table(['NAME', 'STATUS', 'IMPACT'], projects.map((p) => [p.slug, 'Documented', `${p.metric} ${p.metricLabel}`]))
}
function getCredentials() {
  return [L('Credential inventory — public metadata only', 'dim'), ...table(['NAME', 'STATUS', 'ISSUER', 'CREDENTIAL'], certifications.map((c) => [certSlug(c), 'Verified listing', c.issuer, c.name]))]
}
function getContact() {
  const rows = []
  if (profile.email) rows.push(['email', 'Configured', 'mailto contact'])
  if (profile.linkedin) rows.push(['linkedin', 'Configured', 'professional profile'])
  if (profile.github) rows.push(['github', 'Configured', 'code profile'])
  return rows.length ? table(['ROUTE', 'STATUS', 'DESTINATION'], rows) : [L('No public contact routes are configured in this build.', 'dim'), L('Contact information is intentionally not fabricated or exposed.')]
}
function getEvents() {
  return [
    ...table(['WHEN', 'TYPE', 'OBJECT', 'PORTFOLIO EVENT'], [
      ['Jan 2022 – Dec 2026', 'career', 'finova', 'AWS infrastructure & DevOps experience'],
      ['May 2021 – Jan 2022', 'career', 'prepay', '24/7 platform operations experience'],
      ['May 2019 – Apr 2021', 'career', 'sopra', 'Software analysis and testing experience'],
      ['Project record', 'outcome', 'cost-optimisation', '30% reduction in AWS costs'],
      ['Project record', 'outcome', 'release-automation', 'Developer environments provisioned in minutes'],
    ]),
    L('Portfolio milestones, not live Kubernetes events.', 'dim'),
  ]
}

function describePod(name) {
  if (!['mateusz', 'portfolio', 'mateusz-sojka'].includes((name || '').toLowerCase())) return [L(`Error from server (NotFound): pods "${name || ''}" not found`, 'err')]
  return [
    L('Name:         mateusz'), L('Namespace:    portfolio'), L(`Role:         ${profile.title}`),
    L('Focus:        AWS cloud infrastructure and automation'),
    L('Capabilities: Cloud · Automation · Containers · Reliability'),
    L('Experience:   Sopra Steria Banking → PrePay Solutions → Finova (past role)'),
    L('Status:       Profile available'), L('Note:         simulated profile resource; not a running workload', 'dim'),
  ]
}
function describeExperience(name) {
  const job = findBy(experience, name, 'slug', 'company')
  if (!job) return [L(`Error from server (NotFound): career entry "${name}" not found`, 'err')]
  return [L(`Name:       ${job.slug}`), L(`Company:    ${job.company}`), L(`Role:       ${job.role}`), L(`Period:     ${job.period}`), L('Status:     Previous role'), L(`Labels:     ${job.tags.join(', ')}`), L('Responsibilities:'), ...job.points.map((point) => L(`  - ${point}`))]
}
function describeProject(name) {
  const project = findBy(projects, name, 'slug', 'name')
  if (!project) return [L(`Error from server (NotFound): project "${name}" not found`, 'err')]
  return [L(`Name:        ${project.slug}`), L(`Title:       ${project.name}`), L(`Impact:      ${project.metric} ${project.metricLabel}`), L(`Description: ${project.description}`), L(`Technology:  ${project.tech.join(', ')}`), L(`Workflow:    ${project.flow.join(' → ')}`), L(`Outcome:     ${project.value}`), L(`Challenge:   ${project.challenge}`)]
}
function getAll() {
  const rows = [
    ['overview', 'node', 'cloud-platforms', 'Available'],
    ['overview', 'node', 'automation', 'Available'],
    ['overview', 'node', 'containers', 'Available'],
    ['overview', 'node', 'reliability', 'Available'],
    ...skills.flatMap((group) => group.items.map((item) => [group.id, 'skill', slug(item.name), item.label])),
    ...experience.map((job) => ['experience', 'deployment', job.slug, 'Previous role']),
    ...projects.map((project) => ['projects', 'job', project.slug, 'Documented']),
    ...certifications.map((cert) => ['credentials', 'certificate', certSlug(cert), 'Listed']),
    ['contact', 'ingress', 'public-contact', profile.email || profile.linkedin || profile.github ? 'Configured' : 'Not configured'],
  ]
  return [...table(['NAMESPACE', 'RESOURCE', 'NAME', 'STATE'], rows), L('All entries are portfolio records, not live cluster resources.', 'dim')]
}

function kubectl(tokens, activePage) {
  const [sub, ...args] = tokens
  if (!sub) return { lines: [L(`Context: ${activePage}. Try "kubectl get ${pageResource[activePage] || 'nodes'}".`)] }
  const nsIndex = args.findIndex((a) => a === '-n' || a === '--namespace')
  const namespace = nsIndex >= 0 ? args[nsIndex + 1] : (args.find((a) => a.startsWith('--namespace=')) || '').split('=')[1]
  const clean = args.filter((a, i) => !((nsIndex >= 0 && (i === nsIndex || i === nsIndex + 1)) || a.startsWith('--namespace=')))
  const resource = clean[0]
  if (sub === 'get') {
    if (!resource) {
      const defaults = { overview: getNodes, skills: () => getSkills(), experience: getExperience, projects: getProjects, credentials: getCredentials, contact: getContact }
      return { lines: (defaults[activePage] || getNodes)() }
    }
    if (resource === 'nodes') return { lines: getNodes() }
    if (resource === 'pods' || resource === 'skills') return { lines: getSkills(namespace) }
    if (resource === 'deployments' || resource === 'deployment' || resource === 'career') return { lines: namespace === 'projects' ? getProjects() : getExperience() }
    if (resource === 'projects' || resource === 'jobs') return { lines: getProjects() }
    if (resource === 'secrets' || resource === 'credentials' || resource === 'certificates' || resource === 'certs') return { lines: getCredentials() }
    if (resource === 'ingress' || resource === 'services' || resource === 'contact') return { lines: getContact() }
    if (resource === 'events') return { lines: getEvents() }
    if (resource === 'all' && args.includes('-A') || resource === 'all' && args.includes('--all-namespaces')) return { lines: getAll() }
    if (resource === 'all') return { lines: [L('Use kubectl get all -A to inspect every portfolio namespace.', 'dim')] }
    if (resource === 'namespaces' || resource === 'ns') return { lines: table(['NAME', 'CONTENTS'], [['cloud', 'Cloud platforms'], ['containers', 'Container skills'], ['iac', 'Infrastructure & CI/CD'], ['monitoring', 'Observability'], ['scripting', 'Scripting & systems'], ['data', 'Databases'], ['projects', 'Portfolio projects'], ['credentials', 'Public credential metadata'], ['contact', 'Public contact routes']]) }
    return { lines: [L(`error: resource "${resource}" is not available in this portfolio`, 'err'), L('Try kubectl get nodes, pods, deployments, projects, secrets, ingress or events.', 'dim')] }
  }
  if (sub === 'rollout' && args[0] === 'history') {
    const target = args[1] || 'deployment/career'
    return { lines: [L(`deployment.apps/${target.replace('deployment/', '')}`), ...experience.map((job, i) => L(`REVISION  ${experience.length - i}  ${job.company} — ${job.role} (${job.period})`)), L('Career records are historical entries; no rollout is running.', 'dim')] }
  }
  if (sub === 'describe') {
    if (resource === 'pod') return { lines: describePod(clean[1]) }
    if (resource === 'deployment' || resource === 'experience' || resource === 'career') return { lines: describeExperience(clean[1]) }
    if (resource === 'project' || resource === 'job') return { lines: describeProject(clean[1]) }
    if (resource === 'node') { const group = category(clean[1]); return { lines: group ? [L(`Name: ${group.id}`), L(`Category: ${group.title}`), L(`Description: ${group.blurb}`), L(`Skills: ${group.items.map((x) => x.name).join(', ')}`)] : [L(`node "${clean[1] || ''}" not found`, 'err')] } }
    return { lines: [L('Supported describe targets: pod mateusz, deployment career, project <name>, node <namespace>.', 'dim')] }
  }
  if (sub === 'cluster-info') return { lines: [L('Portfolio cluster overview', 'ok'), L('Cloud:         AWS primary; GCP and Azure experience'), L('Automation:    Terraform, CI/CD, Bash, Python'), L('Containers:    Kubernetes, Docker, Helm'), L('Reliability:   Monitoring, observability, FinOps'), L('Simulation:    read-only portfolio data; no live cluster connection', 'dim')] }
  if (sub === 'api-resources') return { lines: table(['NAME', 'SHORTNAMES', 'KIND'], [['nodes', 'no', 'Capability'], ['pods', 'po', 'Skill'], ['deployments', 'deploy', 'CareerRecord'], ['projects', 'job', 'Project'], ['secrets', '', 'CredentialMetadata'], ['ingress', 'ing', 'ContactRoute'], ['events', 'ev', 'PortfolioEvent']]) }
  if (sub === 'config') return { lines: [L('CURRENT   NAME             CLUSTER            NAMESPACE'), L(`*         portfolio-shell  local-simulation   ${activePage}`), L('No Kubernetes context or credentials are configured.', 'dim')] }
  if (sub === 'version') return { lines: [L('Client: portfolio-shell v2.0'), L('Mode: simulated / read-only')] }
  return { lines: [L(`error: unknown kubectl command "${sub}"`, 'err'), L('Type help to list supported portfolio commands.', 'dim')] }
}

export function run(input, ctx = {}) {
  const raw = input.trim()
  if (!raw) return { lines: [] }
  const tokens = raw.split(/\s+/)
  let command = tokens.shift()
  if (command === 'k') command = 'kubectl'
  switch (command) {
    case 'kubectl': return kubectl(tokens, ctx.activePage || 'overview')
    case 'help': case '?': return { lines: HELP }
    case 'clear': case 'cls': return { lines: [], action: { type: 'clear' } }
    case 'exit': case 'quit': case 'close': return { lines: [L('Portfolio shell closed.')], action: { type: 'close' } }
    case 'whoami': return { lines: [L(`${profile.name} · ${profile.title}`), L('Focus: AWS cloud infrastructure and automation')] }
    case 'about': return { lines: [L(profile.summary), L('Experience: Sopra Steria Banking → PrePay Solutions → Finova (past role)')] }
    case 'contact': return { lines: getContact(), action: { type: 'navigate', page: 'contact' } }
    case 'ls': return { lines: [L(PAGES.map((p) => `${p}/`).join('   '))] }
    case 'history': return { lines: (ctx.history || []).map((h, i) => L(`${String(i + 1).padStart(4)}  ${h}`)) }
    case 'open': case 'cd': case 'goto': {
      const page = tokens[0]
      return PAGES.includes(page) ? { lines: [L(`Opening ${page}…`, 'ok')], action: { type: 'navigate', page } } : { lines: [L(`Unknown page: ${page || '(missing)'}`, 'err'), L(`Pages: ${PAGES.join(', ')}`, 'dim')] }
    }
    case 'theme': {
      const mode = tokens[0]
      return ['dark', 'light'].includes(mode) ? { lines: [L(`Theme set to ${mode}.`, 'ok')], action: { type: 'theme', mode } } : { lines: [L('Usage: theme <dark|light>', 'err')] }
    }
    case 'sudo': return { lines: [L('This simulated shell does not provide privileged operations.', 'err')] }
    default: return { lines: [L(`${command}: command not found`, 'err'), L('Type help to see available portfolio commands.', 'dim')] }
  }
}

export const COMPLETIONS = [
  'help', 'clear', 'about', 'contact', 'whoami', 'history', 'ls', 'exit', 'theme dark', 'theme light',
  ...PAGES.map((p) => `open ${p}`),
  'kubectl get nodes', 'kubectl get pods -n skills', 'kubectl rollout history deployment/career',
  'kubectl get deployments -n projects', 'kubectl get secrets -n credentials', 'kubectl get ingress -n contact',
  'kubectl get all -A', 'kubectl describe pod mateusz', 'kubectl get events', 'kubectl cluster-info',
  ...skills.map((s) => `kubectl get pods -n ${s.id}`),
  ...projects.map((p) => `kubectl describe project ${p.slug}`),
]
export const SUGGESTIONS = ['kubectl get nodes', 'kubectl get pods -n skills', 'kubectl rollout history deployment/career', 'kubectl get deployments -n projects', 'kubectl get events', 'help']
