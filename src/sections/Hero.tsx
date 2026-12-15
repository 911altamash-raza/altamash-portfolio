import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Twitter,
} from 'lucide-react'

const socialLinks = [
  { icon: Github, href: 'https://github.com/altamashraza', label: 'GitHub' },
  { icon: Linkedin, href: 'https://linkedin.com/in/altamashraza', label: 'LinkedIn' },
  { icon: Twitter, href: 'https://twitter.com/altamashraza', label: 'Twitter' },
  { icon: Instagram, href: 'https://instagram.com/altamashraza', label: 'Instagram' },
]

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const context = gsap.context(() => {
      gsap.fromTo(
        '.hero-reveal',
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.75, stagger: 0.1, ease: 'power3.out' }
      )
      gsap.fromTo(
        '.hero-portrait',
        { y: 28, opacity: 0, scale: 0.98 },
        { y: 0, opacity: 1, scale: 1, duration: 1, delay: 0.2, ease: 'power3.out' }
      )
    }, heroRef)

    return () => context.revert()
  }, [])

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative isolate min-h-screen overflow-hidden"
      style={{ backgroundColor: 'var(--bg-primary)' }}
    >
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse at 74% 48%, rgba(108,76,176,0.2), transparent 38%), radial-gradient(ellipse at 12% 8%, rgba(34,211,238,0.07), transparent 32%)',
        }}
      />
      <div className="section-container relative grid min-h-screen items-center gap-8 pt-24 pb-10 md:grid-cols-[1.15fr_0.85fr] md:gap-0">
        <div className="relative z-10 max-w-2xl">
          <p className="hero-reveal overline mb-6">Altamash Raza · Digital Portfolio</p>

          <h1
            className="hero-reveal font-display font-bold"
            style={{
              fontSize: 'clamp(40px, 5vw, 72px)',
              letterSpacing: '-0.055em',
              lineHeight: 1.02,
              color: 'var(--text-primary)',
            }}
          >
            Thoughtful design.
            <br />
            <span className="gradient-text">Clean code.</span>
          </h1>

          <p
            className="hero-reveal mt-6 max-w-xl font-body"
            style={{
              fontSize: 'clamp(16px, 1.8vw, 19px)',
              color: 'var(--text-secondary)',
              lineHeight: 1.75,
            }}
          >
            I&apos;m a front-end developer and web designer creating modern, responsive websites
            with a focus on the details that make them feel effortless.
          </p>

          <div className="hero-reveal mt-8 flex flex-wrap gap-3">
            <a className="btn-primary" href="#projects">
              Explore my work
              <ArrowDown size={16} />
            </a>
            <a className="btn-secondary" href="#contact">
              <Mail size={16} />
              Get in touch
            </a>
          </div>

          <div className="hero-reveal mt-10 flex items-center gap-3">
            <span
              className="font-mono text-xs uppercase"
              style={{ color: 'var(--text-muted)', letterSpacing: '1.5px' }}
            >
              Find me
            </span>
            <span className="h-px w-8" style={{ background: 'var(--glass-border-hover)' }} />
            <div className="flex gap-2">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:text-white"
                  style={{
                    border: '1px solid var(--glass-border)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div
          className="hero-portrait relative mx-auto flex h-[35vh] min-h-[260px] max-h-[360px] w-full max-w-[540px] items-end justify-center md:h-[75vh] md:min-h-[540px] md:max-h-[780px]"
        >
          <div
            className="absolute bottom-[5%] left-1/2 aspect-square w-[82%] -translate-x-1/2 rounded-full"
            aria-hidden="true"
            style={{
              background:
                'radial-gradient(circle, rgba(167,139,250,0.22) 0%, rgba(96,165,250,0.08) 48%, transparent 72%)',
              filter: 'blur(8px)',
            }}
          />
          <div
            className="absolute bottom-[4%] left-1/2 aspect-square w-[78%] -translate-x-1/2 rounded-full border"
            aria-hidden="true"
            style={{ borderColor: 'rgba(167,139,250,0.16)' }}
          />
          <img
            src={`${import.meta.env.BASE_URL}altamash-portrait.png`}
            alt="Altamash Raza, front-end developer and web designer"
            className="relative z-10 h-full w-full object-contain object-bottom drop-shadow-[0_30px_55px_rgba(0,0,0,0.45)]"
            fetchPriority="high"
          />
          <div
            className="absolute bottom-8 right-1 z-20 hidden items-center gap-2 rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] backdrop-blur-md sm:flex md:right-0"
            style={{
              backgroundColor: 'rgba(17,19,24,0.82)',
              border: '1px solid var(--glass-border)',
              color: 'var(--text-secondary)',
            }}
          >
            Web developer
            <ArrowUpRight size={14} style={{ color: 'var(--accent-cyan)' }} />
          </div>
        </div>
      </div>
    </section>
  )
}
