import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { FIRM_USERS_TILE, TEAM_SIZE } from './data/firmStats'
import { credentials, pillars, projects, roles } from './data/portfolio'

const linkedin = 'https://www.linkedin.com/in/de-van-do-68a89825b/'
const nav = [
  ['About', '#about'], ['Leadership', '#leadership'], ['Projects', '#projects'],
  ['Experience', '#experience'], ['Credentials', '#certifications']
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
  const menuButton = useRef<HTMLButtonElement>(null)
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuButton.current?.focus()
      }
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

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <nav className="shell nav-inner" aria-label="Main navigation" ref={navRef}>
          <a className="brand" href="#home" aria-label="De Van Do home"><span className="monogram">DV<span>.</span></span><span className="brand-name">De Van Do</span></a>
          <button className="menu-toggle" type="button" ref={menuButton} aria-expanded={menuOpen} aria-controls="nav-links" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'Close' : 'Menu'} <span aria-hidden="true">{menuOpen ? '×' : '≡'}</span></button>
          <div className={'nav-links' + (menuOpen ? ' open' : '')} id="nav-links">
            {nav.map(([title, href]) => <a key={href} href={href} onClick={closeMenu}>{title}</a>)}
            <a className="nav-contact" href="#contact" onClick={closeMenu}>Contact <span aria-hidden="true">↗</span></a>
          </div>
        </nav>
      </header>
      <main id="main" tabIndex={-1}>
        <section className="hero" id="home" aria-labelledby="hero-title">
          <div className="shell">
            <div className="hero-grid">
              <div className="hero-copy">
                <div className="mobile-identity"><img src="/avatar.jpg" alt="Portrait of De Van Do" width="88" height="88" /><div><strong>De Van Do</strong><span>San Diego, California</span></div></div>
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
            <ul className="stat-grid" aria-label="Career at a glance">
              {stats.map(s => <li className="stat" key={s.label}><strong>{s.value}</strong><span>{s.label}</span></li>)}
            </ul>
          </div>
        </section>

        <section className="section about" id="about" tabIndex={-1}>
          <div className="shell about-grid">
            <SectionHeading label="About me" title="From technical foundations to enterprise leadership." />
            <div className="about-copy">
              <p>I have built my career at Knobbe Martens, progressing through four roles since 2001. Today, I lead the Systems Support team while maintaining responsibility for enterprise infrastructure, identity, cloud and critical business platforms.</p>
              <p>My approach is practical: keep systems reliable, improve how work gets done, develop people and align technology with the organization's needs. That combination of hands-on experience and team leadership shapes the way I approach every project.</p>
              <a className="text-link" href="#experience">View career journey <span aria-hidden="true">→</span></a>
              <dl className="about-facts"><div><dt>Industry</dt><dd>Legal technology</dd></div><div><dt>Education</dt><dd>BS, Information Decision Systems<br />San Diego State University</dd></div></dl>
            </div>
          </div>
        </section>

        <section className="section leadership" id="leadership" tabIndex={-1}>
          <div className="shell">
            <SectionHeading label="Leadership & expertise" title="Technology with purpose." intro="A balance of hands-on technical depth, operational ownership and people development." />
            <div className="pillar-grid" id="expertise">
              {pillars.map(p => <article className="pillar" key={p.title}><span className="pillar-line" aria-hidden="true" /><h3>{p.title}</h3><p>{p.description}</p><ul className="skills-list" aria-label="Related skills">{p.skills.map(skill => <li key={skill}>{skill}</li>)}</ul></article>)}
            </div>
          </div>
        </section>

        <section className="section work" id="projects" tabIndex={-1}>
          <div className="shell">
            <SectionHeading label="Selected work" title="Turning technology into outcomes." intro="A selection of initiatives spanning modernization, operational efficiency and enterprise service delivery." />
            <div className="projects-grid">
              {projects.map(p => <article className={'project' + (p.featured ? ' project-featured' : '')} key={p.title}>
                <div className="project-top"><span>{p.category}</span><span className={'status ' + (p.status === 'In progress' ? 'ongoing' : 'delivered')}>{p.status}</span></div>
                <h3>{p.title}</h3><p>{p.description}</p>
                <div className="project-impact"><strong>{p.metric}</strong><span>{p.metricLabel}</span></div>
                <details className="project-details">
                  <summary aria-label={'Read case study: ' + p.title}>Read case study <span aria-hidden="true" className="detail-arrow">+</span></summary>
                  <dl>
                    <div><dt>Challenge</dt><dd>{p.challenge}</dd></div>
                    <div><dt>Approach</dt><dd>{p.approach}</dd></div>
                    <div><dt>{p.status === 'In progress' ? 'Current focus' : 'Impact'}</dt><dd>{p.impact}</dd></div>
                  </dl>
                </details>
              </article>)}
            </div>
          </div>
        </section>

        <section className="section career" id="experience" tabIndex={-1}>
          <div className="shell career-grid">
            <div><SectionHeading label="Career journey" title="Four roles. One commitment to growth." intro="Progressive responsibility at a national intellectual property law firm since 2001." /><a className="text-link" href="/resume.pdf" download="DeVanDo-Resume.pdf">Download full résumé <span aria-hidden="true">↓</span></a></div>
            <div className="timeline"><a className="employer" href="https://www.knobbe.com/" target="_blank" rel="noreferrer">Knobbe Martens <span aria-hidden="true">↗</span></a>
              {roles.map((r, i) => <article className={'role ' + (i === 0 ? 'current' : '')} key={r.title}><p className="dates">{r.dates}</p><h3>{r.title}</h3><p>{r.description}</p><details className="role-details"><summary aria-label={'Responsibilities: ' + r.title}>Key responsibilities <span aria-hidden="true" className="detail-arrow">+</span></summary><ul>{r.highlights.map(highlight => <li key={highlight}>{highlight}</li>)}</ul></details></article>)}
            </div>
          </div>
        </section>

        <section className="section credentials" id="certifications" tabIndex={-1}>
          <div className="shell">
            <SectionHeading label="Professional development" title="Learning is part of the work." />
            <div className="credential-grid">
              {credentials.map(c => <article className="credential" key={c.title}><span className="issuer">{c.issuer}</span><h3>{c.title}</h3><p>{c.type}</p><span className="credential-date">{c.date}</span></article>)}
            </div>
            <p className="previous">Previously held certifications: AWS Solutions Architect – Associate and ISC2 Certified in Cybersecurity (CC).</p>
          </div>
        </section>

        <section className="contact" id="contact" tabIndex={-1}><div className="shell contact-inner"><div><p className="eyebrow">Get in touch</p><h2>Let's connect.</h2><p>I'm always happy to discuss enterprise technology, IT operations and professional development.</p></div><div className="contact-actions"><a className="button primary" href={linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn <span aria-hidden="true">↗</span></a><a className="button secondary" href="mailto:dvando@gmail.com">Send an email <span aria-hidden="true">↗</span></a></div></div></section>
      </main>
      <footer className="footer"><div className="shell footer-inner"><a className="brand" href="#home"><span className="monogram">DV<span>.</span></span><span>De Van Do</span></a><p>© 2026 De Van Do · San Diego, CA</p><a href="#home">Back to top ↑</a></div></footer>
    </>
  )
}
