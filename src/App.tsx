import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { FIRM_USERS_TILE, TEAM_SIZE } from './data/firmStats'
import { credentials, pillars, projects, roles } from './data/portfolio'

const linkedin = 'https://www.linkedin.com/in/de-van-do-68a89825b/'
const nav = [['Work', '#projects'], ['About', '#about'], ['Expertise', '#leadership'], ['Experience', '#experience'], ['Credentials', '#certifications']]
const facts = [
  { value: '25+', label: 'Years in IT' }, { value: FIRM_USERS_TILE, label: 'Users supported' },
  { value: '7', label: 'Offices nationwide' }, { value: String(TEAM_SIZE), label: 'Team members led' }
]
const featured = projects.filter(p => p.featured)
const otherProjects = projects.filter(p => !p.featured)

function CaseDetails({ project }: { project: typeof projects[number] }) {
  return <details className="project-details">
    <summary aria-label={'Read case study: ' + project.title}>Project details <span className="detail-mark" aria-hidden="true" /></summary>
    <dl><div><dt>Challenge</dt><dd>{project.challenge}</dd></div>
      <div><dt>Approach</dt><dd>{project.approach}</dd></div>
      <div><dt>{project.status === 'In progress' ? 'Current focus' : 'Outcome'}</dt><dd>{project.impact}</dd></div>
    </dl>
  </details>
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
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !navRef.current?.contains(event.target)) setMenuOpen(false)
    }
    const desktop = window.matchMedia('(min-width: 861px)')
    const onResize = (event: MediaQueryListEvent) => { if (event.matches) setMenuOpen(false) }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    desktop.addEventListener('change', onResize)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
      desktop.removeEventListener('change', onResize)
    }
  }, [menuOpen])

  function closeMenu(event: MouseEvent<HTMLAnchorElement>) {
    if (!menuOpen) return
    const id = event.currentTarget.hash.slice(1)
    setMenuOpen(false)
    requestAnimationFrame(() => document.getElementById(id)?.focus({ preventScroll: true }))
  }

  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header">
      <nav className="shell nav-inner" aria-label="Main navigation" ref={navRef}>
        <a className="brand" href="#home" onClick={closeMenu} aria-label="De Van Do home">De Van Do<span>.</span></a>
        <button className="menu-toggle" type="button" ref={menuButton} aria-expanded={menuOpen} aria-controls="nav-links" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'Close' : 'Menu'} <span aria-hidden="true">{menuOpen ? '×' : '☰'}</span></button>
        <div className={'nav-links' + (menuOpen ? ' open' : '')} id="nav-links">
          {nav.map(([title, href]) => <a key={href} href={href} onClick={closeMenu}>{title}</a>)}
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Contact <span aria-hidden="true">↗</span></a>
        </div>
      </nav>
    </header>

    <main id="main" tabIndex={-1}>
      <section className="hero" id="home" tabIndex={-1} aria-labelledby="hero-title">
        <div className="shell hero-grid">
          <div className="hero-copy">
            <p className="location">San Diego, California</p>
            <h1 id="hero-title">De Van Do<span>.</span></h1>
            <p className="hero-role">Senior Network Administrator<br className="desktop-break" /> &amp; IT Support Manager</p>
            <p className="hero-description">I’ve spent more than 25 years in IT, from hands-on technical support to managing enterprise infrastructure and a team of six. I enjoy making complex systems easier to manage and helping people become better at what they do.</p>
            <div className="hero-actions">
              <a className="primary-link" href="#projects">See my work <span aria-hidden="true">↓</span></a>
              <a className="text-link" href="/resume.pdf" download="DeVanDo-Resume.pdf">Download résumé <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <figure className="portrait">
            <img src="/avatar.jpg" alt="Portrait of De Van Do" width="800" height="800" fetchPriority="high" />
            <figcaption><span>IT operations &amp; infrastructure</span><a href={linkedin} target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a></figcaption>
          </figure>
        </div>
        <dl className="shell facts" aria-label="Career at a glance">
          {facts.map(f => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
        </dl>
      </section>

      <section className="shell section work" id="projects" tabIndex={-1}>
        <div className="section-intro"><h2>Selected work</h2><p>A closer look at projects I’ve led or contributed to, from streamlining everyday administration to modernizing enterprise systems.</p></div>
        <div className="featured-work">
          {featured.map((p, i) => <article className={'feature feature-' + i} key={p.title}>
            <div className="feature-main"><p className="project-meta">{p.category} <span aria-hidden="true">/</span> {p.status}</p>
              <h3>{p.title}</h3><p>{p.description}</p>
              <CaseDetails project={p} />
            </div>
            <div className="feature-outcome"><strong>{p.metric}</strong><p>{p.metricLabel}</p></div>
          </article>)}
        </div>
        <div className="other-work">
          <h3 className="subheading">More initiatives</h3>
          {otherProjects.map(p => <article className="project-row" key={p.title}>
            <div><p className="project-meta">{p.category} <span aria-hidden="true">/</span> {p.status}</p><h4>{p.title}</h4><p>{p.description}</p><CaseDetails project={p} /></div>
            <div className="row-outcome"><strong>{p.metric}</strong><p>{p.metricLabel}</p></div>
          </article>)}
        </div>
      </section>

      <section className="about-band" id="about" tabIndex={-1}>
        <div className="shell about-grid">
          <div><h2>About me</h2><p className="about-lead">I started in technical support in 2001. I still enjoy solving problems firsthand.</p></div>
          <div className="about-copy"><p>My career has grown at Knobbe Martens, where I’ve progressed through four roles. Today I lead the Systems Support team while staying involved in infrastructure, identity, cloud services and key enterprise applications.</p>
            <p>Managing people has changed how I approach technical work. I’m interested in building processes that the whole team can use, sharing knowledge, and giving technicians opportunities to take on more responsibility.</p>
            <p>My goal is to leave systems and teams in better shape than I found them.</p>
            <dl className="about-facts"><div><dt>Industry</dt><dd>Legal technology</dd></div><div><dt>Education</dt><dd>BS, Information Decision Systems<br />San Diego State University</dd></div></dl>
          </div>
        </div>
      </section>

      <section className="shell section expertise" id="leadership" tabIndex={-1}>
        <div className="section-intro"><h2>What I work on</h2><p>My role spans infrastructure, service delivery, cloud administration and the people who keep it all running.</p></div>
        <div className="expertise-list" id="expertise" tabIndex={-1}>{pillars.map(p => <article key={p.title}>
          <h3>{p.title}</h3><div><p>{p.description}</p><p className="skill-line">{p.skills.join(' · ')}</p></div>
        </article>)}</div>
      </section>

      <section className="shell section career" id="experience" tabIndex={-1}>
        <div className="career-grid">
          <div className="career-intro"><h2>Career history</h2><a className="employer" href="https://www.knobbe.com/" target="_blank" rel="noreferrer">Knobbe Martens <span aria-hidden="true">↗</span></a><p>Four roles at a national intellectual property law firm since 2001.</p><a className="text-link" href="/resume.pdf" download="DeVanDo-Resume.pdf">Full résumé (PDF) <span aria-hidden="true">↗</span></a></div>
          <div className="timeline">{roles.map((r, i) => <article className={'role' + (i === 0 ? ' current' : '')} key={r.title}>
            <p className="dates">{r.dates}</p><h3>{r.title}</h3><p>{r.description}</p>
            <details className="role-details"><summary aria-label={'Responsibilities: ' + r.title}>Key responsibilities <span className="detail-mark" aria-hidden="true" /></summary><ul>{r.highlights.map(h => <li key={h}>{h}</li>)}</ul></details>
          </article>)}</div>
        </div>
      </section>

      <section className="shell section credentials" id="certifications" tabIndex={-1}>
        <div className="section-intro"><h2>Credentials</h2><p>Professional certifications and training.</p></div>
        <div className="credential-list">{credentials.map(c => <article key={c.title}><div><p className="issuer">{c.issuer}</p><h3>{c.title}</h3></div><p>{c.type}<span>{c.date}</span></p></article>)}</div>
        <p className="previous">Previously held: AWS Solutions Architect – Associate and ISC2 Certified in Cybersecurity (CC).</p>
      </section>

      <section className="contact" id="contact" tabIndex={-1}>
        <div className="shell contact-inner"><div><h2>Let’s talk.</h2><p>Have a question about IT operations, infrastructure or working together? I’d be happy to hear from you.</p></div>
          <div className="contact-links"><a href="mailto:dvando@gmail.com">Send me an email <span aria-hidden="true">↗</span></a><a href={linkedin} target="_blank" rel="noreferrer">Find me on LinkedIn <span aria-hidden="true">↗</span></a></div>
        </div>
      </section>
    </main>
    <footer className="footer"><div className="shell footer-inner"><p>© 2026 De Van Do · San Diego, CA</p><a href="#home">Back to top <span aria-hidden="true">↑</span></a></div></footer>
  </>
}
