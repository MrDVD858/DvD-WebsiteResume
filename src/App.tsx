import { useState } from 'react'
import { FIRM_USERS_TILE, TEAM_SIZE } from './data/firmStats'

const linkedin = 'https://www.linkedin.com/in/de-van-do-68a89825b/'
const nav = [
  ['About', '#about'], ['Leadership', '#leadership'], ['Projects', '#projects'],
  ['Experience', '#experience'], ['Credentials', '#certifications']
]
const pillars = [
  { title: 'IT operations & service delivery', description: 'Enterprise infrastructure ownership, service continuity, ITSM modernization and practical operational standards.' },
  { title: 'People & team development', description: 'Hiring, mentoring, workload management, escalation and building a capable, collaborative support organization.' },
  { title: 'Cloud & identity modernization', description: 'Microsoft 365, Entra ID, Intune, hybrid identity and the transition toward modern device management.' },
  { title: 'Security & information governance', description: 'Access lifecycle, endpoint security, confidentiality controls and secure enterprise application administration.' },
  { title: 'Enterprise platforms & infrastructure', description: 'Networking, virtualization, storage, document management and eDiscovery technology in complex professional-services environments.' },
  { title: 'Automation & process improvement', description: 'PowerShell and API integrations that simplify repetitive work, improve consistency and make operations more scalable.' }
]
const projects = [
  { title: 'Enterprise endpoint modernization', category: 'Cloud & identity', status: 'In progress', description: 'Leading the shift toward Entra ID and Intune-managed devices to improve mobility, centralized management and security.', outcome: 'Modern device management' },
  { title: 'Document management transformation', category: 'Enterprise applications', status: 'Delivered', description: 'Led successive document management migrations from legacy file shares to modern cloud platforms, planning cutovers around business continuity.', outcome: 'Four migration phases' },
  { title: 'IT service delivery modernization', category: 'Operations & leadership', status: 'Delivered', description: 'Led ITSM platform selection and implementation, improving technician permissions, ticket assignment and escalation processes.', outcome: 'Structured service delivery' },
  { title: 'Automation at enterprise scale', category: 'Operational efficiency', status: 'Delivered', description: 'Developed PowerShell and API automation for recurring administrative work, replacing multiday manual processes with repeatable workflows.', outcome: 'Days to minutes' },
  { title: 'Enterprise AI adoption', category: 'Emerging technology', status: 'In progress', description: 'Contributing an infrastructure and operations perspective to AI evaluation, integration and technology governance initiatives.', outcome: 'Responsible evaluation' },
  { title: 'Multi-office infrastructure delivery', category: 'Business continuity', status: 'Delivered', description: 'Planned and delivered office relocations and off-site trial technology, coordinating technical deployments with business needs.', outcome: '30+ trial deployments' }
]
const roles = [
  { dates: '2026 – Present', title: 'Senior Network Administrator & IT Support Manager', description: 'Enterprise infrastructure, identity and service delivery leadership alongside management of the Systems Support team.' },
  { dates: '2009 – 2025', title: 'Senior Network Administrator', description: 'Enterprise networking, cloud modernization, document management, infrastructure and automation.' },
  { dates: '2005 – 2009', title: 'Junior Network Administrator', description: 'Network operations, multi-office coverage and litigation technology support.' },
  { dates: '2001 – 2005', title: 'Systems Support Technician', description: 'End-user technology support, enterprise applications and technical troubleshooting.' }
]
const stats = [
  { value: '25+', label: 'Years of IT experience' }, { value: FIRM_USERS_TILE, label: 'Users supported' },
  { value: '7', label: 'National offices' }, { value: String(TEAM_SIZE), label: 'Team members led' }
]

function SectionHeading({ label, title, intro }: { label: string; title: string; intro?: string }) {
  return <div className="section-heading-v2"><p className="eyebrow">{label}</p><h2>{title}</h2>{intro && <p className="intro">{intro}</p>}</div>
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <nav className="shell nav-inner" aria-label="Main navigation">
          <a className="brand" href="#home" aria-label="De Van Do home"><span className="monogram">DV<span>.</span></span><span className="brand-name">De Van Do</span></a>
          <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="nav-links" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'Close' : 'Menu'} <span aria-hidden="true">{menuOpen ? '×' : '≡'}</span></button>
          <div className={'nav-links' + (menuOpen ? ' open' : '')} id="nav-links">
            {nav.map(([title, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{title}</a>)}
            <a className="nav-contact" href="#contact" onClick={() => setMenuOpen(false)}>Contact <span aria-hidden="true">↗</span></a>
          </div>
        </nav>
      </header>
      <main id="main">
        <section className="hero" id="home" aria-labelledby="hero-title">
          <div className="shell">
            <div className="hero-grid">
              <div className="hero-copy">
                <p className="hero-kicker"><span className="location-dot" /> San Diego, California</p>
                <p className="hero-name">De Van Do</p>
                <h1 id="hero-title">Building resilient IT.<br /><span>Leading people.</span></h1>
                <p className="hero-role">Senior Network Administrator &amp; IT Support Manager</p>
                <p className="hero-description">25+ years of progressive enterprise IT experience, connecting infrastructure, cloud modernization and service delivery with thoughtful technical leadership.</p>
                <div className="actions">
                  <a className="button primary" href="#projects">Explore my work <span aria-hidden="true">↘</span></a>
                  <a className="button secondary" href="/resume.pdf" download="DeVanDo-Resume.pdf">Download résumé <span aria-hidden="true">↓</span></a>
                </div>
              </div>
              <figure className="portrait-card">
                <img src="/avatar.jpg" alt="Professional portrait of De Van Do" width="800" height="800" fetchPriority="high" />
                <figcaption><div><strong>De Van Do</strong><span>Infrastructure &amp; IT Operations Leadership</span></div><a href={linkedin} target="_blank" rel="noreferrer" aria-label="De Van Do on LinkedIn">in <span aria-hidden="true">↗</span></a></figcaption>
              </figure>
            </div>
            <div className="stat-grid" aria-label="Career at a glance">
              {stats.map(s => <div className="stat" key={s.label}><strong>{s.value}</strong><span>{s.label}</span></div>)}
            </div>
          </div>
        </section>

        <section className="section about" id="about">
          <div className="shell about-grid">
            <SectionHeading label="About me" title="From technical foundations to enterprise leadership." />
            <div className="about-copy">
              <p>I have built my career at Knobbe Martens, progressing through four roles since 2001. Today, I lead the Systems Support team while maintaining responsibility for enterprise infrastructure, identity, cloud and critical business platforms.</p>
              <p>My approach is practical: keep systems reliable, improve how work gets done, develop people and align technology with the organization's needs. I bring the perspective of someone who has both designed and supported the systems people depend on every day.</p>
              <a className="text-link" href="#experience">View career journey <span aria-hidden="true">→</span></a>
              <dl className="about-facts"><div><dt>Industry</dt><dd>Legal technology</dd></div><div><dt>Education</dt><dd>BS, Information Decision Systems<br />San Diego State University</dd></div></dl>
            </div>
          </div>
        </section>

        <section className="section leadership" id="leadership">
          <div className="shell">
            <SectionHeading label="Leadership & expertise" title="Technology with purpose." intro="A balance of hands-on technical depth, operational ownership and people development." />
            <div className="pillar-grid" id="expertise">
              {pillars.map(p => <article className="pillar" key={p.title}><span className="pillar-line" aria-hidden="true" /><h3>{p.title}</h3><p>{p.description}</p></article>)}
            </div>
          </div>
        </section>

        <section className="section work" id="projects">
          <div className="shell">
            <SectionHeading label="Selected work" title="Turning technology into outcomes." intro="A selection of initiatives spanning modernization, operational efficiency and enterprise service delivery." />
            <div className="projects-grid">
              {projects.map((p, i) => <article className={'project project-' + i} key={p.title}>
                <div className="project-top"><span>{p.category}</span><span className={'status ' + (p.status === 'In progress' ? 'ongoing' : 'delivered')}>{p.status}</span></div>
                <h3>{p.title}</h3><p>{p.description}</p><div className="outcome"><span className="outcome-mark" aria-hidden="true">↗</span>{p.outcome}</div>
              </article>)}
            </div>
          </div>
        </section>

        <section className="section career" id="experience">
          <div className="shell career-grid">
            <div><SectionHeading label="Career journey" title="Four roles. One commitment to growth." intro="Progressive responsibility at a national intellectual property law firm since 2001." /><a className="text-link" href="/resume.pdf" download="DeVanDo-Resume.pdf">Download full résumé <span aria-hidden="true">↓</span></a></div>
            <div className="timeline"><a className="employer" href="https://www.knobbe.com/" target="_blank" rel="noreferrer">Knobbe Martens <span aria-hidden="true">↗</span></a>
              {roles.map((r, i) => <article className={'role ' + (i === 0 ? 'current' : '')} key={r.title}><p className="dates">{r.dates}</p><h3>{r.title}</h3><p>{r.description}</p></article>)}
            </div>
          </div>
        </section>

        <section className="section credentials" id="certifications">
          <div className="shell">
            <SectionHeading label="Professional development" title="Learning is part of the work." />
            <div className="credential-grid">
              <div className="credential"><span className="issuer">CompTIA</span><h3>Security+ ce</h3><p>Active certification</p></div>
              <div className="credential"><span className="issuer">Microsoft</span><h3>Azure Fundamentals</h3><p>Active certification</p></div>
              <div className="credential"><span className="issuer">Okta</span><h3>Explore Identity Foundations</h3><p>Training credential</p></div>
            </div>
            <p className="previous">Previously held certifications: AWS Solutions Architect – Associate and ISC2 Certified in Cybersecurity (CC).</p>
          </div>
        </section>

        <section className="contact" id="contact"><div className="shell contact-inner"><div><p className="eyebrow">Get in touch</p><h2>Let's connect.</h2><p>I'm always happy to discuss enterprise technology, IT operations and professional development.</p></div><div className="contact-actions"><a className="button primary" href={linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn <span aria-hidden="true">↗</span></a><a className="button secondary" href="mailto:dvando@gmail.com">Send an email <span aria-hidden="true">↗</span></a></div></div></section>
      </main>
      <footer className="footer"><div className="shell footer-inner"><a className="brand" href="#home"><span className="monogram">DV<span>.</span></span><span>De Van Do</span></a><p>© 2026 De Van Do · San Diego, CA</p><a href="#home">Back to top ↑</a></div></footer>
    </>
  )
}
