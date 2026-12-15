import { useEffect, useState } from 'react'
import { ArrowUp, Github, Linkedin, Twitter, Instagram } from 'lucide-react'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
]

const socialLinks = [
  { icon: Github, href: 'https://github.com/altamashraza', label: 'GitHub' },
  { icon: Linkedin, href: 'https://linkedin.com/in/altamashraza', label: 'LinkedIn' },
  { icon: Twitter, href: 'https://twitter.com/altamashraza', label: 'Twitter' },
  { icon: Instagram, href: 'https://instagram.com/altamashraza', label: 'Instagram' },
]

export default function Footer() {
  const [showBackToTop, setShowBackToTop] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <footer
        style={{
          backgroundColor: 'var(--bg-footer)',
          paddingTop: '64px',
          paddingBottom: '32px',
        }}
      >
        <div className="section-container">
          {/* Top Row */}
          <div className="grid md:grid-cols-3 gap-10 mb-8">
            {/* Logo & Tagline */}
            <div>
              <span className="font-display text-2xl font-bold gradient-text">AR</span>
              <p
                className="font-body mt-3"
                style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.7 }}
              >
                Building the web, one pixel at a time.
              </p>
            </div>

            {/* Nav Links */}
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="font-body text-sm transition-colors duration-200"
                  style={{ color: 'var(--text-secondary)' }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--text-primary)' }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-secondary)' }}
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Social Icons */}
            <div className="flex gap-3 md:justify-end">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex items-center justify-center w-8 h-8 rounded-full transition-all duration-200 hover:scale-110"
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
                  <social.icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Divider */}
          <div
            style={{
              height: '1px',
              backgroundColor: 'rgba(240,240,240,0.06)',
              margin: '32px 0',
            }}
          />

          {/* Bottom Row */}
          <div className="text-center">
            <p className="font-body" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
              &copy; 2026 Altamash Raza. All rights reserved. | Designed & Built with passion
            </p>
          </div>
        </div>
      </footer>

      {/* Back to Top Button */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-12 h-12 rounded-full transition-all duration-300"
        style={{
          backgroundColor: 'var(--accent-purple)',
          color: 'var(--bg-primary)',
          opacity: showBackToTop ? 1 : 0,
          pointerEvents: showBackToTop ? 'auto' : 'none',
          transform: showBackToTop ? 'scale(1)' : 'scale(0.8)',
          boxShadow: showBackToTop ? '0 0 20px rgba(167,139,250,0.4)' : 'none',
        }}
        onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.1)' }}
        onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)' }}
        aria-label="Back to top"
      >
        <ArrowUp size={20} />
      </button>
    </>
  )
}
