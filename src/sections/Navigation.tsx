import { useEffect, useState, useCallback } from 'react'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
]

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return

    document.body.style.overflow = 'hidden'
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [mobileOpen])

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`)
          }
        })
      },
      { rootMargin: '-40% 0px -55% 0px' }
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const handleClick = useCallback((e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    setMobileOpen(false)
    const el = document.querySelector(href)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }, [])

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-[100] transition-all duration-300"
        style={{
          backgroundColor: scrolled ? 'rgba(11, 12, 16, 0.85)' : 'transparent',
          backdropFilter: scrolled ? 'var(--backdrop-blur)' : 'none',
          WebkitBackdropFilter: scrolled ? 'var(--backdrop-blur)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(167, 139, 250, 0.08)' : '1px solid transparent',
        }}
      >
        <div className="section-container flex items-center justify-between" style={{ height: '72px' }}>
          <a
            href="#"
            className="font-display text-xl font-bold gradient-text"
            onClick={(e) => {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
          >
            AR
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleClick(e, link.href)}
                className="relative font-body text-sm font-medium transition-colors duration-200 group"
                style={{
                  color: activeSection === link.href ? 'var(--accent-purple)' : 'var(--text-secondary)',
                }}
              >
                {link.label}
                <span
                  className="absolute -bottom-1 left-0 h-[2px] rounded-full transition-all duration-200"
                  style={{
                    width: activeSection === link.href ? '100%' : '0%',
                    background: 'var(--accent-purple)',
                  }}
                />
                <span
                  className="absolute -bottom-1 left-0 h-[2px] w-0 rounded-full group-hover:w-full transition-all duration-200"
                  style={{ background: 'var(--accent-purple)' }}
                />
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
          >
            {mobileOpen ? (
              <X size={24} style={{ color: 'var(--text-primary)' }} />
            ) : (
              <Menu size={24} style={{ color: 'var(--text-primary)' }} />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="fixed inset-0 z-[99] flex flex-col items-center justify-center gap-8 lg:hidden"
          style={{ backgroundColor: 'rgba(11, 12, 16, 0.98)', backdropFilter: 'var(--backdrop-blur)' }}
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleClick(e, link.href)}
              className="font-display text-2xl font-semibold transition-colors duration-200"
              style={{
                color: activeSection === link.href ? 'var(--accent-purple)' : 'var(--text-primary)',
              }}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </>
  )
}
