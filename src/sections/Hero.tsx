import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { Github, Linkedin, Twitter, Instagram, ChevronDown, ExternalLink, Mail } from 'lucide-react'

const typingTexts = [
  'Front-End Developer',
  'Web Designer',
  'AI Automation Learner',
  'Prompt Engineer',
]

const socialLinks = [
  { icon: Github, href: 'https://github.com/altamashraza', label: 'GitHub' },
  { icon: Linkedin, href: 'https://linkedin.com/in/altamashraza', label: 'LinkedIn' },
  { icon: Twitter, href: 'https://twitter.com/altamashraza', label: 'Twitter' },
  { icon: Instagram, href: 'https://instagram.com/altamashraza', label: 'Instagram' },
]

export default function Hero() {
  const [typedText, setTypedText] = useState('')
  const [textIndex, setTextIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const heroRef = useRef<HTMLElement>(null)

  // Typing effect
  useEffect(() => {
    const currentText = typingTexts[textIndex]
    const typeSpeed = isDeleting ? 50 : 100

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setTypedText(currentText.substring(0, typedText.length + 1))
        if (typedText.length + 1 === currentText.length) {
          setTimeout(() => setIsDeleting(true), 2000)
        }
      } else {
        setTypedText(currentText.substring(0, typedText.length - 1))
        if (typedText.length - 1 === 0) {
          setIsDeleting(false)
          setTextIndex((prev) => (prev + 1) % typingTexts.length)
        }
      }
    }, typeSpeed)

    return () => clearTimeout(timer)
  }, [typedText, textIndex, isDeleting])

  // Entrance animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.3 })

      tl.fromTo('.hero-overline', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' })
        .fromTo('.hero-name', { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }, '-=0.5')
        .fromTo('.hero-subtitle', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }, '-=0.5')
        .fromTo('.hero-typing', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }, '-=0.4')
        .fromTo('.hero-buttons', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }, '-=0.3')
        .fromTo('.hero-socials', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }, '-=0.3')
    }, heroRef)

    return () => ctx.revert()
  }, [])

  const scrollToSection = (href: string) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center overflow-hidden"
      id="hero"
    >
      {/* Video Background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover"
        style={{ zIndex: 0 }}
        aria-hidden="true"
      >
        <source src="/aurora-gradient-cinematic.mp4" type="video/mp4" />
      </video>

      {/* Dark Overlay Gradient */}
      <div
        className="absolute inset-0"
        style={{
          zIndex: 1,
          background: 'linear-gradient(to top right, rgba(11,12,16,0.88) 0%, rgba(11,12,16,0.5) 50%, rgba(11,12,16,0.2) 100%)',
        }}
      />

      {/* Content */}
      <div className="relative section-container w-full" style={{ zIndex: 2, paddingTop: '72px' }}>
        <div className="max-w-2xl">
          <p className="hero-overline overline mb-6 opacity-0">Altamash Raza</p>

          <h1
            className="hero-name font-display font-bold text-glow opacity-0"
            style={{
              fontSize: 'clamp(42px, 6vw, 72px)',
              letterSpacing: '-2px',
              lineHeight: 1.1,
              color: 'var(--text-primary)',
            }}
          >
            Front-End Developer
            <br />
            <span className="gradient-text">& Designer</span>
          </h1>

          <p
            className="hero-subtitle font-body mt-6 opacity-0"
            style={{
              fontSize: '18px',
              color: 'var(--text-secondary)',
              maxWidth: '480px',
              lineHeight: 1.7,
            }}
          >
            Crafting pixel-perfect interfaces and intelligent web experiences.
          </p>

          {/* Typing Animation */}
          <div className="hero-typing mt-4 opacity-0" style={{ minHeight: '32px' }}>
            <span
              className="font-mono text-sm"
              style={{ color: 'var(--accent-purple)', letterSpacing: '0.5px' }}
            >
              {typedText}
              <span
                className="inline-block w-[2px] h-5 ml-1 align-middle"
                style={{
                  backgroundColor: 'var(--accent-purple)',
                  animation: 'blink 1s step-end infinite',
                }}
              />
            </span>
          </div>

          {/* CTA Buttons */}
          <div className="hero-buttons flex flex-wrap gap-4 mt-8 opacity-0">
            <button
              className="btn-primary"
              onClick={() => scrollToSection('#projects')}
            >
              <ExternalLink size={16} />
              View Projects
            </button>
            <button
              className="btn-secondary"
              onClick={() => scrollToSection('#contact')}
            >
              <Mail size={16} />
              Contact Me
            </button>
          </div>

          {/* Social Icons */}
          <div className="hero-socials flex gap-3 mt-10 opacity-0">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="flex items-center justify-center w-10 h-10 rounded-full transition-all duration-200 hover:scale-110"
                style={{
                  border: '1px solid rgba(240,240,240,0.15)',
                  color: 'var(--text-secondary)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--accent-purple)'
                  e.currentTarget.style.color = 'var(--accent-purple)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(240,240,240,0.15)'
                  e.currentTarget.style.color = 'var(--text-secondary)'
                }}
              >
                <social.icon size={16} />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{ zIndex: 2 }}
      >
        <span className="font-mono text-xs uppercase" style={{ color: 'var(--text-muted)', letterSpacing: '2px' }}>
          Scroll
        </span>
        <ChevronDown
          size={20}
          style={{ color: 'var(--text-muted)' }}
          className="animate-bounce"
        />
      </div>

      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>
    </section>
  )
}
