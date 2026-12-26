/** Public-facing portfolio copy. Keep operational details general and validate new facts before publication. */
export const pillars = [
  { title: 'IT operations & service delivery', description: 'Enterprise infrastructure ownership, service continuity, ITSM modernization and practical operational standards.', skills: ['ITSM', 'Escalation', 'Runbooks'] },
  { title: 'People & team development', description: 'Hiring, mentoring, workload management and building a capable, collaborative support organization.', skills: ['Coaching', 'Team leadership', 'Process design'] },
  { title: 'Cloud & identity modernization', description: 'Microsoft cloud services, hybrid identity and the transition toward modern device management.', skills: ['Microsoft 365', 'Entra ID', 'Intune'] },
  { title: 'Security & information governance', description: 'Access lifecycle, endpoint security, confidentiality controls and secure enterprise application administration.', skills: ['Identity lifecycle', 'Access governance'] },
  { title: 'Enterprise platforms & infrastructure', description: 'Networking, virtualization, storage, document management and eDiscovery technology in professional services.', skills: ['iManage', 'Relativity', 'Infrastructure'] },
  { title: 'Automation & process improvement', description: 'Repeatable workflows that simplify routine work, improve consistency and make operations more scalable.', skills: ['PowerShell', 'REST APIs', 'Microsoft Graph'] }
]

export const projects = [
  {
    title: 'IT process automation', category: 'Operational efficiency', status: 'Delivered', featured: true,
    description: 'Replaced repetitive manual administration with reliable, repeatable workflows.',
    metric: 'Days to minutes', metricLabel: 'Administrative task turnaround',
    challenge: 'Bulk document workspace administration was time-consuming and heavily dependent on manual work.',
    approach: 'Built PowerShell and REST API workflows, then extended automation to identity and messaging administration.',
    impact: 'Reduced selected multiday administrative tasks to minutes.'
  },
  {
    title: 'Document management transformation', category: 'Enterprise applications', status: 'Delivered', featured: true,
    description: 'Led the evolution of enterprise document management while protecting business continuity.',
    metric: '4 phases', metricLabel: 'Document management modernization',
    challenge: 'Modernize document management across a national firm without disrupting daily legal work.',
    approach: 'Planned successive migrations from file shares to enterprise document management and cloud platforms, using weekend cutover windows.',
    impact: 'Users were operational on Monday following each migration cutover.'
  },
  {
    title: 'Enterprise endpoint modernization', category: 'Cloud & identity', status: 'In progress', featured: false,
    description: 'Leading the move toward modern, centrally managed devices.',
    metric: 'Entra ID + Intune', metricLabel: 'Modern management strategy',
    challenge: 'Transition a hybrid device estate to a more consistent, modern management model.',
    approach: 'Lead the firm-managed device initiative, starting with a partner pilot and planning broader adoption.',
    impact: 'The initiative is underway; the objective is improved central management, security and mobility.'
  },
  {
    title: 'IT service delivery modernization', category: 'Operations & leadership', status: 'Delivered', featured: false,
    description: 'Improved service delivery through a modern ITSM platform and clearer support workflows.',
    metric: 'Structured ITSM', metricLabel: 'Service delivery model',
    challenge: 'Replace a legacy ticketing platform and distribute work more consistently across the support team.',
    approach: 'Led platform selection and implementation, with role-based permissions and rotation-based ticket assignment.',
    impact: 'Established a structured service platform and a more balanced approach to technician workload.'
  },
  {
    title: 'Enterprise AI adoption', category: 'Emerging technology', status: 'In progress', featured: false,
    description: 'Helping evaluate emerging technology with an infrastructure and operations perspective.',
    metric: 'AI governance', metricLabel: 'Responsible evaluation',
    challenge: 'Evaluate emerging AI capabilities against enterprise requirements and business needs.',
    approach: 'Contribute to technology and AI committee initiatives, evaluation and integration planning.',
    impact: 'The work is ongoing, with a focus on responsible adoption and practical business use cases.'
  },
  {
    title: 'Multi-office infrastructure delivery', category: 'Business continuity', status: 'Delivered', featured: false,
    description: 'Planned technical deployments for office relocations and off-site trials.',
    metric: '30+ deployments', metricLabel: 'Off-site trial technology',
    challenge: 'Deliver technology in time-sensitive environments while preserving continuity.',
    approach: 'Coordinated connectivity, equipment and on-site support, and mentored technicians in deployment practices.',
    impact: 'Delivered 15 office relocations and more than 30 off-site trial technology deployments.'
  }
]

export const roles = [
  { dates: 'Jan 2026 – Present', title: 'Senior Network Administrator & IT Support Manager', description: 'Enterprise infrastructure, identity and service delivery leadership alongside management of the Systems Support team.', highlights: ['Lead and develop the support team, with responsibility for coaching, hiring and escalation.', 'Lead modernization initiatives and expand operational documentation to reduce single-person dependencies.'] },
  { dates: '2009 – Dec 2025', title: 'Senior Network Administrator', description: 'Enterprise networking, cloud modernization, document management, infrastructure and automation.', highlights: ['Led document management migrations and enterprise network refresh cycles.', 'Developed automation and delivered nationwide infrastructure deployments.'] },
  { dates: '2005 – 2009', title: 'Junior Network Administrator', description: 'Network operations, multi-office coverage and litigation technology support.', highlights: ['Owned local infrastructure support and provided remote coverage across offices.', 'Established litigation technology deployment practices.'] },
  { dates: 'Jul 2001 – 2005', title: 'Systems Support Technician', description: 'End-user technology support, enterprise applications and technical troubleshooting.', highlights: ['Delivered Tier 1 and Tier 2 support in a Windows enterprise environment.', 'Supported document management applications and off-site legal proceedings.'] }
]

export const credentials = [
  { issuer: 'CompTIA', title: 'Security+ ce', type: 'Active certification', date: 'Expires June 2028' },
  { issuer: 'Microsoft', title: 'Azure Fundamentals', type: 'Active certification', date: 'Issued September 2022' },
  { issuer: 'Okta', title: 'Explore Identity Foundations', type: 'Training credential', date: 'Issued August 2025' }
]
