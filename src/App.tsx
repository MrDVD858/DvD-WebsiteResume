import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { CAREER_FACTS } from './data/firmStats'
import { credentials, pillars, projects, roles } from './data/portfolio'

const linkedin = 'https://www.linkedin.com/in/de-van-do-68a89825b/'
const resume = '/resume.pdf'
const nav = [
  { title: 'Work', href: '#projects' },
  { title: 'Leadership', href: '#leadership' },
  { title: 'Career', href: '#experience' },
]
const featured = projects.filter(p => p.featured)
const otherProjects = projects.filter(p => !p.featured)
type Project = typeof projects[number]

function CaseDetails({ project }: { project: Project }) {
  return <details className="project-details">
    <summary aria-label={'Project details: ' + project.title}>Project details <span className="detail-mark" aria-hidden="true" /></summary>
    <dl>
      <div><dt>Challenge</dt><dd>{project.challenge}</dd></div>
      <div><dt>Approach</dt><dd>{project.approach}</dd></div>
      <div><dt>{project.status === 'In progress' ? 'Current focus' : 'Outcome'}</dt><dd>{project.impact}</dd></div>
    </dl>
  </details>
}

function ProjectMeta({ project }: { project: Project }) {
  return <p className="project-meta">
    <span>{project.category}</span><span className="meta-divider" aria-hidden="true">/</span>
    <span className={'project-status' + (project.status === 'In progress' ? ' ongoing' : '')}>{project.status}</span>
  </p>
}

function CareerFacts() {
  return <dl className="career-facts" aria-label="Career at a glance">
    {CAREER_FACTS.map(f => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
  </dl>
}

function ExecutiveHero() {
  return <section className="hero" id="home" tabIndex={-1} aria-labelledby="hero-title">
    <div className="identity-panel">
      <div className="identity-inner">
        <h1 id="hero-title">De Van Do</h1>
        <figure className="portrait">
          <img src="/avatar.jpg" alt="Portrait of De Van Do" width="800" height="800" fetchPriority="high" />
        </figure>
        <div className="identity-details">
          <p className="hero-role">Senior Network Administrator <span>&amp; IT Support Manager</span></p>
          <p className="location">San Diego, California</p>
          <a className="identity-link" href={linkedin} target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </div>
    <div className="hero-message">
      <div className="message-inner">
        <span aria-hidden="true" className="quote-mark">“</span>
        <blockquote className="leadership-statement">
          <p>My goal is to leave <em>systems</em> and <em>teams</em> in better shape than I found them.</p>
        </blockquote>
        <p className="hero-description">I lead a six-person IT support team and manage infrastructure and identity for a national intellectual property law firm.</p>
        <CareerFacts />
        <div className="hero-actions">
          <a className="primary-link" href="#projects">Explore my work <span aria-hidden="true">↓</span></a>
          <a className="text-link" href={resume} download="DeVanDo-Resume.pdf">Download résumé</a>
        </div>
      </div>
    </div>
  </section>
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setMenuOpen(false); menuButton.current?.focus() }
    }
    const onFocusIn = (event: FocusEvent) => {
      if (event.target instanceof Node && !navRef.current?.contains(event.target)) setMenuOpen(false)
    }
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !navRef.current?.contains(event.target)) setMenuOpen(false)
    }
    const desktop = window.matchMedia('(min-width: 901px)')
    const onResize = (event: MediaQueryListEvent) => { if (event.matches) setMenuOpen(false) }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('focusin', onFocusIn)
    desktop.addEventListener('change', onResize)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('focusin', onFocusIn)
      desktop.removeEventListener('change', onResize)
    }
  }, [menuOpen])

  function closeMenu(event: MouseEvent<HTMLAnchorElement>) {
    if (!menuOpen) return
    const id = event.currentTarget.hash.slice(1)
    setMenuOpen(false)
    requestAnimationFrame(() => {
      if (id) document.getElementById(id)?.focus({ preventScroll: true })
      else menuButton.current?.focus({ preventScroll: true })
    })
  }

  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header">
      <nav className="nav-inner" aria-label="Main navigation" ref={navRef}>
        <div className="nav-brand-panel">
          <a className="brand" href="#home" onClick={closeMenu} aria-label="De Van Do home">DV<span>.</span></a>
        </div>
        <button className="menu-toggle" type="button" ref={menuButton} aria-expanded={menuOpen} aria-controls="nav-links" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? 'Close' : 'Menu'} <span aria-hidden="true">{menuOpen ? '×' : '☰'}</span>
        </button>
        <div className={'nav-links' + (menuOpen ? ' open' : '')} id="nav-links">
          {nav.map(n => <a key={n.href} href={n.href} onClick={closeMenu}>{n.title}</a>)}
          <a className="nav-resume" href={resume} download="DeVanDo-Resume.pdf" onClick={closeMenu}>Résumé <span aria-hidden="true">↓</span></a>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Contact</a>
        </div>
      </nav>
    </header>

    <main id="main" tabIndex={-1}>
      <ExecutiveHero />

      <section className="section work shell" id="projects" tabIndex={-1}>
        <div className="section-intro">
          <h2>Selected work</h2>
          <p>Enterprise technology initiatives I’ve led or contributed to, with a focus on continuity, modernization and how IT services support the business.</p>
        </div>
        <div className="featured-work">
          {featured.map(p => <article className="feature" key={p.title}>
            <div className="feature-main">
              <ProjectMeta project={p} />
              <h3>{p.title}</h3><p className="project-description">{p.description}</p>
              <CaseDetails project={p} />
            </div>
            <div className="feature-outcome">
              <p className="outcome-label">Business continuity</p>
              <p className="outcome-headline">{p.featureHeadline ?? p.metric}</p>
              <p className="outcome-description">{'featureSummary' in p ? p.featureSummary : p.impact}</p>
              <p className="outcome-metric"><strong>{p.metric}</strong><span>{p.metricLabel}</span></p>
            </div>
          </article>)}
        </div>
        <div className="other-work">
          <h3 className="subheading">Additional initiatives</h3>
          {otherProjects.map(p => <article className="project-row" key={p.title}>
            <div className="project-row-main"><ProjectMeta project={p} /><h4>{p.title}</h4><p className="project-description">{p.description}</p><CaseDetails project={p} /></div>
            <div className="row-outcome"><strong>{p.metric}</strong><p>{p.metricLabel}</p></div>
          </article>)}
        </div>
      </section>

      <section className="leadership-section section" id="leadership" tabIndex={-1}>
        <div className="shell">
          <div className="section-intro"><h2>How I lead</h2><p>I develop technicians, improve service workflows and keep critical systems dependable across the firm.</p></div>
          <div className="leadership-grid">
            {pillars.slice(0, 2).map(p => <article key={p.title} className="leadership-pillar">
              <h3>{p.title}</h3><p>{p.description}</p><p className="skill-line">{p.skills.join(' · ')}</p>
            </article>)}
          </div>
          <div className="expertise-section" id="expertise" tabIndex={-1}>
            <h3 className="subheading">Technical expertise</h3>
            <div className="expertise-grid">
              {pillars.slice(2).map(p => <article key={p.title}>
                <h4>{p.title}</h4><p>{p.description}</p><p className="skill-line">{p.skills.join(' · ')}</p>
              </article>)}
            </div>
          </div>
        </div>
      </section>

      <section className="shell section career" id="experience" tabIndex={-1}>
        <div className="career-grid">
          <div className="career-intro">
            <h2>Career progression</h2>
            <a className="employer" href="https://www.knobbe.com/" target="_blank" rel="noreferrer">Knobbe Martens <span aria-hidden="true">↗</span></a>
            <p>Four roles at a national intellectual property law firm since 2001.</p>
            <a className="text-link" href={resume} download="DeVanDo-Resume.pdf">Download full résumé (PDF)</a>
          </div>
          <div className="timeline">{roles.map((r, i) => <article className={'role' + (i === 0 ? ' current' : '')} key={r.title}>
            <p className="dates">{r.dates}</p><h3>{r.title}</h3><p>{r.description}</p>
            <details className="role-details" open={i === 0 ? true : undefined}>
              <summary aria-label={'Key responsibilities: ' + r.title}>Key responsibilities <span className="detail-mark" aria-hidden="true" /></summary>
              <ul>{r.highlights.map(h => <li key={h}>{h}</li>)}</ul>
            </details>
          </article>)}</div>
        </div>
      </section>

      <section className="about-band section" id="about" tabIndex={-1}>
        <div className="shell about-grid">
          <div><h2>About me</h2><p className="about-lead">I started in technical support in 2001. I still enjoy solving problems firsthand.</p></div>
          <div className="about-copy">
            <p>My career has grown at Knobbe Martens, where I’ve progressed through four roles. Today I lead the Systems Support team while staying involved in infrastructure, identity, cloud services and key enterprise applications.</p>
            <p>Managing people has changed how I approach technical work. I’m interested in building processes that the whole team can use, sharing knowledge, and giving technicians opportunities to take on more responsibility.</p>
            <dl className="about-facts">
              <div><dt>Industry</dt><dd>Legal technology</dd></div>
              <div><dt>Education</dt><dd>BS, Information Decision Systems<br />San Diego State University</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <section className="section shell credentials" id="certifications" tabIndex={-1}>
        <div className="section-intro"><h2>Credentials</h2><p>Professional certifications and training.</p></div>
        <div className="credential-list">{credentials.map(c => <article key={c.title}>
          <div><p className="issuer">{c.issuer}</p><h3>{c.title}</h3></div><p>{c.type}<span>{c.date}</span></p>
        </article>)}</div>
        <p className="previous">Previously held: AWS Solutions Architect – Associate and ISC2 Certified in Cybersecurity (CC).</p>
      </section>

      <section className="contact section" id="contact" tabIndex={-1}>
        <div className="shell contact-inner">
          <div><h2>Get in touch</h2><p>Have a question about IT operations, infrastructure or working together? I’d be happy to hear from you.</p></div>
          <div className="contact-links">
            <a href="mailto:dvando@gmail.com">Send me an email <span aria-hidden="true">↗</span></a>
            <a href={linkedin} target="_blank" rel="noreferrer">Find me on LinkedIn <span aria-hidden="true">↗</span></a>
            <a href={resume} download="DeVanDo-Resume.pdf">Download résumé <span aria-hidden="true">↓</span></a>
          </div>
        </div>
      </section>
    </main>
    <footer className="footer"><div className="shell footer-inner"><p>© 2026 De Van Do · San Diego, CA</p><div><a href="#about">About</a><a href="#certifications">Credentials</a><a href="#home">Back to top <span aria-hidden="true">↑</span></a></div></div></footer>
  </>
}
