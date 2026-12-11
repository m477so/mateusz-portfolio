// All portfolio content lives here, taken from the resume.
// Contact details come from build-time env vars (see .env.example) so no personal
// data is hard-coded in the repository.
export const profile = {
  name: 'Mateusz Sojka',
  title: 'DevOps Engineer',
  subtitle: 'Cloud & Platform Infrastructure',
  email: 'mateuszsojka29@gmail.com',
  linkedin: import.meta.env.VITE_LINKEDIN_URL || '',
  github: import.meta.env.VITE_GITHUB_URL || '',
  summary:
    'AWS Cloud Infrastructure & Automation',
}

export const stats = [
  { value: 30, suffix: '%', label: 'AWS Cloud Infrastructure & Automation' },
  { value: 7, suffix: '+', label: 'years in IT & engineering (since 2019)' },
  { value: 4, suffix: '', label: 'industry certifications' },
]

export const skills = [
  { id: 'cloud', icon: '☁', title: 'Cloud Platforms', blurb: 'Multi-cloud infrastructure, architecture and operations across AWS, GCP and Azure.', items: [
    { name: 'AWS', label: 'Primary' }, { name: 'Amazon EKS', label: 'Hands-on' }, { name: 'Amazon EC2', label: 'Hands-on' }, { name: 'Amazon RDS', label: 'Hands-on' }, { name: 'Amazon VPC', label: 'Hands-on' }, { name: 'AWS Lambda', label: 'Hands-on' }, { name: 'Amazon S3', label: 'Hands-on' }, { name: 'GCP', label: 'Experience' }, { name: 'Microsoft Azure', label: 'Experience' },
  ] },
  { id: 'containers', icon: '⬡', title: 'Containers & Orchestration', blurb: 'Containerization and orchestration of distributed applications and microservices.', items: ['Kubernetes', 'Docker', 'Helm'].map((name) => ({ name, label: 'Hands-on' })) },
  { id: 'iac', icon: '⌘', title: 'Infrastructure, CI/CD & Source Control', blurb: 'Automating infrastructure provisioning, configuration management, software delivery and source control workflows.', items: [
    { name: 'Terraform', label: 'Primary IaC' }, { name: 'AWS CloudFormation', label: 'Hands-on' }, { name: 'GitHub Actions', label: 'Experience' }, { name: 'AWS CodePipeline', label: 'Hands-on' }, { name: 'AWS CodeCommit', label: 'Hands-on' },
  ] },
  { id: 'monitoring', icon: '◔', title: 'Monitoring & Observability', blurb: 'Monitoring, logging and observability to maintain reliable production environments and accelerate incident resolution.', items: ['Datadog', 'Grafana', 'Amazon CloudWatch'].map((name) => ({ name, label: name === 'Grafana' ? 'Experience' : 'Hands-on' })) },
  { id: 'scripting', icon: '>_', title: 'Scripting & Systems', blurb: 'Automating operational workflows, managing Linux environments and building tools to eliminate repetitive tasks.', items: ['Linux', 'Bash', 'Python'].map((name) => ({ name, label: 'Hands-on' })) },
  { id: 'data', icon: '▤', title: 'Databases & Data Services', blurb: 'Working with relational and document-oriented databases across cloud and self-managed environments.', items: ['MySQL', 'MariaDB', 'MongoDB', 'Amazon DocumentDB'].map((name) => ({ name, label: 'Hands-on' })) },
]

export const experience = [
  {
    company: 'Finova',
    slug: 'finova',
    role: 'DevOps Engineer',
    period: 'Jan 2022 – Dec 2026',
    summary:
      'Responsible for designing, maintaining and continuously improving cloud infrastructure and production platforms, primarily on AWS. Focused on infrastructure automation, event-driven architectures, microservices support, CI/CD optimization and cloud cost efficiency.',
    tags: ['AWS', 'Terraform', 'Kubernetes', 'Docker', 'FinOps'],
    points: [
      'Held end-to-end responsibility for the company’s cloud infrastructure and production platform, keeping services reliable, secure, scalable and cost-effective across AWS, with some workloads and support across GCP and Azure.',
      'Set technical direction and chose services, tools and approaches; planned infrastructure changes balancing business needs, engineering effort, operational risk and cloud spend.',
      'Managed infrastructure as code with Terraform and maintained CI/CD with AWS CodePipeline and GitHub Actions; supported source control through CodeCommit and Git-based workflows.',
      'Supported Kubernetes-based applications and microservices: deployments, releases, environment changes and new services, in collaboration with developers.',
      'Built Bash and Python automations to cut manual operational work; handled tickets, investigated incidents and supported developers, internal support teams and customers.',
      'Contributed to FinOps, security and access-control improvements.',
      'Maintained monitoring and visibility with CloudWatch, Datadog and Grafana; wrote technical documentation and supported knowledge sharing.',
      'Supported data extracts, SQL tasks and migrations, including a large-scale customer data transfer using S3, EFS, DataSync, IAM policies, Terraform and custom Bash scripts.',
      'Led the migration of an SFTP service from DigitalOcean to AWS, maintaining continuity for data and users.',
      'Mentored a junior DevOps engineer through onboarding and day-to-day work: code reviews, pairing on incidents and infrastructure changes, and guidance on Terraform, Kubernetes and operational best practice.',
    ],
    highlight: 'Reduced monthly AWS costs by 30%',
  },
  {
    company: 'PrePay Solutions',
    slug: 'prepay',
    role: 'Linux Engineer',
    period: 'May 2021 – Jan 2022',
    summary: 'Supported a 24/7/365 transaction-processing platform from a Network Operations Centre.',
    tags: ['Linux', 'Bash', 'Grafana', 'AppDynamics', 'Nagios', 'SQL'],
    points: [
      'Supported a 24/7/365 transaction-processing platform in a Network Operations Centre, investigating incidents and resolving escalated issues for internal and external customers.',
      'Used Nagios, AppDynamics, Grafana and Atlassian tools for monitoring, log analysis and investigation; carried out server health checks, patching and maintenance using Bash and Linux.',
      'Worked with SQL to investigate queries and produce reports from large datasets; supported platform updates and helped train new team members.',
    ],
  },
  {
    company: 'Sopra Steria Banking',
    slug: 'sopra',
    role: 'Software Analyst',
    period: 'May 2019 – Apr 2021',
    summary: 'Release, disaster-recovery and security testing for banking systems.',
    tags: ['Red Hat Linux', 'Puppet', 'Tomcat', 'Oracle'],
    points: [
      'Tested software releases, disaster recovery procedures and penetration-testing activities across legacy and modern web-based systems.',
      'Investigated software issues against business requirements and SLAs; worked with Red Hat Linux, Puppet, Tomcat and Oracle environments.',
      'Produced client documentation, supported ticket triage and helped onboard and train colleagues.',
    ],
  },
]

// Each project is drawn from work described in the resume.
export const projects = [
  {
    name: 'AWS Cost Optimisation',
    slug: 'cost-optimisation',
    metric: '−30%',
    metricLabel: 'monthly AWS spend',
    description: 'A FinOps-driven effort to cut cloud spend without compromising reliability.',
    tech: ['AWS', 'CloudWatch', 'EKS', 'RDS'],
    flow: ['Analyse spend', 'Optimise CloudWatch, EKS & RDS', 'Measure', 'Sustain'],
    value: 'Monthly AWS costs reduced by 30%, primarily through optimisation of CloudWatch, EKS and RDS usage.',
    challenge: 'Balancing cost reduction against operational risk and production reliability.',
  },
  {
    name: 'Release & Developer Environment Automation',
    slug: 'release-automation',
    metric: 'Minutes',
    metricLabel: 'to a configured test environment',
    description:
      'A release pipeline and CI/CD workflows that let developers provision configured test environments themselves.',
    tech: ['GitHub Actions', 'AWS CodePipeline', 'Terraform', 'Kubernetes'],
    flow: ['Developer request', 'CI/CD workflow', 'Provision environment', 'Ready to test'],
    value: 'Significantly accelerated release cycles and improved delivery speed.',
    challenge: 'Making environment provisioning repeatable and fast enough to be self-service.',
  },
  {
    name: 'SFTP Migration: DigitalOcean to AWS',
    slug: 'sftp-migration',
    metric: 'Led',
    metricLabel: 'end-to-end migration',
    description: 'Led the migration of a production SFTP service from DigitalOcean to AWS.',
    tech: ['AWS', 'DigitalOcean'],
    flow: ['Plan', 'Build on AWS', 'Migrate', 'Cut over'],
    value: 'Maintained continuity for data and users while moving the service onto AWS.',
    challenge: 'Moving a live service between providers without disrupting users.',
  },
  {
    name: 'Large-Scale Customer Data Transfer',
    slug: 'data-transfer',
    metric: 'S3 + EFS',
    metricLabel: 'transferred with DataSync',
    description: 'Supported a large-scale customer data transfer using AWS-native services.',
    tech: ['S3', 'EFS', 'DataSync', 'IAM', 'Terraform', 'Bash'],
    flow: ['Provision (Terraform)', 'Scope access (IAM)', 'Transfer (DataSync)', 'Script (Bash)'],
    value: 'Delivered a customer data transfer with codified infrastructure and scoped access.',
    challenge: 'Moving a large volume of data under controlled IAM access.',
  },
]

export const certifications = [
  { name: 'Certified Kubernetes Administrator', short: 'CKA', issuer: 'CNCF' },
  { name: 'AWS Certified Cloud Practitioner', short: 'AWS', issuer: 'Amazon Web Services' },
  { name: 'Microsoft Certified: Azure Fundamentals', short: 'AZ', issuer: 'Microsoft' },
  { name: 'CompTIA A+', short: 'A+', issuer: 'CompTIA' },
]

export const education = [
  { name: 'Software Development', school: 'City of Bristol College' },
  { name: 'ICT', school: 'London West Thames College' },
]

// Each page is presented as a Kubernetes-style "namespace" with the kind of resource it holds.
export const navLinks = [
  { id: 'overview', label: 'Overview', kind: 'Namespace', icon: '◎' },
  { id: 'skills', label: 'Skills', kind: 'Pods', icon: '⬡' },
  { id: 'experience', label: 'Experience', kind: 'Deployments', icon: '⟳' },
  { id: 'credentials', label: 'Credentials', kind: 'Certificates', icon: '✔' },
  { id: 'contact', label: 'Contact', kind: 'Ingress', icon: '⇄' },
]
