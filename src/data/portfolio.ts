/** Public-facing portfolio copy. Keep operational details general and validate new facts before publication. */
export const pillars = [
  { title: 'IT operations & service delivery', description: 'I led the move to a modern service desk platform and introduced a rotation for assigning tickets across the team.', skills: ['ITSM', 'Escalation', 'Runbooks'] },
  { title: 'People & team development', description: 'I hire and mentor technicians, share operational knowledge and give team members opportunities to take on more complex work.', skills: ['Coaching', 'Team leadership', 'Process design'] },
  { title: 'Cloud & identity modernization', description: 'Managing Microsoft cloud services and hybrid identity while moving toward centrally managed devices.', skills: ['Microsoft 365', 'Entra ID', 'Intune'] },
  { title: 'Security & information governance', description: 'Managing access throughout the employee lifecycle, endpoint controls and enterprise application permissions.', skills: ['Identity lifecycle', 'Access governance'] },
  { title: 'Enterprise platforms & infrastructure', description: 'Supporting the networks, storage and enterprise platforms that keep legal teams working.', skills: ['iManage', 'Relativity', 'Infrastructure'] },
  { title: 'Automation & process improvement', description: 'Writing scripts and API workflows to cut down on repetitive administration and make changes easier to repeat.', skills: ['PowerShell', 'REST APIs', 'Microsoft Graph'] }
]

export const projects = [
  {
    title: 'Document management transformation', category: 'Enterprise applications', status: 'Delivered', featured: true,
    description: 'I led successive document management migrations, planning cutovers around the firm’s working week.',
    featureHeadline: 'Ready for Monday.', featureSummary: 'Success meant attorneys and staff could begin work after each weekend cutover.', metric: '4 phases', metricLabel: 'Document management modernization',
    challenge: 'Modernize document management across a national firm without disrupting daily legal work.',
    approach: 'Planned successive migrations from file shares to enterprise document management and cloud platforms, using weekend cutover windows.',
    impact: 'Users were operational on Monday following each migration cutover.'
  },
  {
    title: 'IT service delivery modernization', category: 'Operations & leadership', status: 'Delivered', featured: false,
    description: 'I led the move from a legacy ticketing system to a modern ITSM platform with clearer assignment workflows.',
    metric: 'ITSM rollout', metricLabel: 'Ticket rotation and assignment',
    challenge: 'Replace a legacy ticketing platform and distribute work more consistently across the support team.',
    approach: 'Led platform selection and implementation, with role-based permissions and rotation-based ticket assignment.',
    impact: 'Established a structured service platform and a more balanced approach to technician workload.'
  },
  {
    title: 'Enterprise endpoint modernization', category: 'Cloud & identity', status: 'In progress', featured: false,
    description: 'I’m leading a partner pilot and planning the broader rollout of centrally managed firm devices.',
    metric: 'Entra ID + Intune', metricLabel: 'Modern management strategy',
    challenge: 'Transition a hybrid device estate to a more consistent, modern management model.',
    approach: 'Lead the firm-managed device initiative, starting with a partner pilot and planning broader adoption.',
    impact: 'The initiative is underway; the objective is improved central management, security and mobility.'
  },
  {
    title: 'IT process automation', category: 'Operational efficiency', status: 'Delivered', featured: false,
    description: 'I built scripts and API workflows for bulk document workspace administration, identity and messaging tasks.',
    metric: 'Days to minutes', metricLabel: 'Administrative task turnaround',
    challenge: 'Bulk document workspace administration was time-consuming and heavily dependent on manual work.',
    approach: 'Built PowerShell and REST API workflows, then extended automation to identity and messaging administration.',
    impact: 'Reduced selected multiday administrative tasks to minutes.'
  },
  {
    title: 'Multi-office infrastructure delivery', category: 'Business continuity', status: 'Delivered', featured: false,
    description: 'I coordinated technology for office moves and off-site trials, including hands-on mentoring for technicians.',
    metric: '30+ deployments', metricLabel: 'Off-site trial technology',
    challenge: 'Deliver technology in time-sensitive environments while preserving continuity.',
    approach: 'Coordinated connectivity, equipment and on-site support, and mentored technicians in deployment practices.',
    impact: 'Delivered 15 office relocations and more than 30 off-site trial technology deployments.'
  },
  {
    title: 'Enterprise AI adoption', category: 'Emerging technology', status: 'In progress', featured: false,
    description: 'I contribute to the firm’s technology and AI committee as it evaluates practical enterprise use cases.',
    metric: 'In evaluation', metricLabel: 'Technology and AI committee',
    challenge: 'Evaluate emerging AI capabilities against enterprise requirements and business needs.',
    approach: 'Contribute to technology and AI committee initiatives, evaluation and integration planning.',
    impact: 'The work is ongoing, with a focus on responsible adoption and practical business use cases.'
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
