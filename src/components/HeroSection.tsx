import AnimatedHeading from './AnimatedHeading'
import FadeIn from './FadeIn'
import NetworkBackground from './NetworkBackground'
import CountUp from './CountUp'
import { FIRM_USERS_TEXT, FIRM_USERS_TILE, TEAM_SIZE } from '../data/firmStats'

export default function HeroSection() {
  return (
    <section className="relative w-full h-screen flex flex-col overflow-hidden" style={{ background: '#0C1526' }}>
      {/* Ambient glow — soft cyan radial for depth behind the hero. Shows on every
          viewport (behind the globe on desktop, on its own on mobile). Static CSS,
          no canvas — can't collide with the text and costs nothing to render. */}
      <div className="absolute inset-0 z-0" style={{ background: 'radial-gradient(ellipse 120% 80% at 50% 42%, rgba(0,212,255,0.13) 0%, rgba(0,212,255,0.03) 48%, transparent 72%)' }} />

      {/* Faint grid — mobile only. Fills the visual space the desktop globe occupies,
          masked to fade out before it reaches the copy. */}
      <div className="absolute inset-0 z-0 md:hidden" style={{
        backgroundImage: 'linear-gradient(rgba(0,212,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.05) 1px, transparent 1px)',
        backgroundSize: '34px 34px',
        WebkitMaskImage: 'radial-gradient(ellipse 90% 55% at 50% 30%, #000 0%, transparent 68%)',
        maskImage: 'radial-gradient(ellipse 90% 55% at 50% 30%, #000 0%, transparent 68%)',
      }} />

      {/* Rotating globe — desktop only, transparent canvas so navy + glow show through */}
      <NetworkBackground />

      {/* Bottom scrim (navy) keeps the copy readable over whatever is behind it */}
      <div className="absolute inset-0 z-10" style={{ background: 'linear-gradient(to bottom, rgba(12,21,38,0) 0%, rgba(12,21,38,0.35) 55%, rgba(12,21,38,0.95) 100%)' }} />

      <div className="relative z-20 flex-1 flex flex-col justify-end px-6 md:px-12 lg:px-20 pb-16 lg:pb-24 max-w-6xl mx-auto w-full">
        <FadeIn delay={100} duration={800}>
          <span className="tag mb-6 block w-fit">San Diego, CA · Remote</span>
        </FadeIn>

        <AnimatedHeading
          lines={['De Van Do']}
          className="text-white mb-2"
          style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: 'clamp(52px, 9vw, 110px)',
            fontWeight: 700,
            letterSpacing: '-0.04em',
            lineHeight: 1,
          }}
          initialDelay={300}
          charDelay={40}
        />

        <FadeIn delay={900} duration={900}>
          <p className="text-xl md:text-2xl font-light mb-1" style={{ color: '#00D4FF' }}>
            Sr. Network Administrator & IT Support Manager
          </p>
        </FadeIn>

        {/* Positioning line — mirrors the resume header so the two documents echo
            each other for anyone who checks both. */}
        <FadeIn delay={1000} duration={900}>
          <p className="text-sm md:text-base text-gray-400 mb-2 tracking-wide">
            Infrastructure & IT Operations Leadership · Enterprise Systems · Legal Technology
          </p>
        </FadeIn>

        <FadeIn delay={1100} duration={900}>
          <p className="text-gray-400 text-base md:text-lg mb-8 max-w-2xl leading-relaxed">
            25 years of progressive ownership across enterprise infrastructure and service delivery at a
            national IP law firm of {FIRM_USERS_TEXT} users — network, identity, and cloud across 7 offices, plus leadership
            of the firm's support organization.
          </p>
        </FadeIn>

        <FadeIn delay={1400} duration={900}>
          <div className="flex flex-wrap gap-4">
            <a href="#experience"
              className="px-8 py-3 rounded-lg font-medium text-black transition-opacity hover:opacity-90"
              style={{ background: '#00D4FF' }}>
              View My Experience
            </a>
            <a href="#contact"
              className="liquid-glass border border-white/20 text-white px-8 py-3 rounded-lg font-medium hover:border-cyan-400/50 transition-colors">
              Get In Touch
            </a>
            {/* 📄 Download Resume — drop a file named "resume.pdf" into /public/ to activate */}
            <a href="/resume.pdf" download="DeVanDo-Resume.pdf"
              className="liquid-glass border border-white/10 text-gray-400 hover:text-white px-8 py-3 rounded-lg font-medium hover:border-white/30 transition-colors flex items-center gap-2">
              <span>↓</span> Resume PDF
            </a>
          </div>
        </FadeIn>

        <FadeIn delay={1700} duration={900}>
          <div className="flex flex-wrap gap-8 mt-12 pt-8 border-t border-white/10">
            {[
              { value: FIRM_USERS_TILE, label: 'Users Supported' },
              { value: '7', label: 'National Offices' },
              { value: String(TEAM_SIZE), label: 'Person Team Led' },
              { value: '25+', label: 'Years Experience' },
            ].map((s) => (
              <div key={s.label}>
                <CountUp
                  value={s.value}
                  className="text-2xl font-bold"
                  style={{ fontFamily: 'Space Grotesk, sans-serif', color: '#00D4FF' }}
                />
                <p className="text-xs text-gray-500 mt-1 tracking-wide">{s.label}</p>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
