import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Mail, MapPin, Clock, Github, Linkedin, Twitter, Instagram, Send } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const socialLinks = [
  { icon: Github, href: 'https://github.com/altamashraza', label: 'GitHub' },
  { icon: Linkedin, href: 'https://linkedin.com/in/altamashraza', label: 'LinkedIn' },
  { icon: Twitter, href: 'https://twitter.com/altamashraza', label: 'Twitter' },
  { icon: Instagram, href: 'https://instagram.com/altamashraza', label: 'Instagram' },
]

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null)
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const ctx = gsap.context(() => {
      const leftItems = el.querySelectorAll('.reveal-left')
      gsap.fromTo(
        leftItems,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      )

      const rightItems = el.querySelectorAll('.reveal-right')
      gsap.fromTo(
        rightItems,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      )
    }, el)

    return () => ctx.revert()
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio inquiry from ${formData.name}`)
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    )
    window.location.href = `mailto:hello@altamashraza.dev?subject=${subject}&body=${body}`
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ name: '', email: '', message: '' })
    }, 3000)
  }

  return (
    <section
      ref={sectionRef}
      id="contact"
      style={{
        backgroundColor: 'var(--bg-primary)',
        paddingTop: 'var(--section-padding-y)',
        paddingBottom: 'var(--section-padding-y)',
      }}
    >
      <div className="section-container">
        <div className="grid lg:grid-cols-[55%_45%] gap-12 lg:gap-16">
          {/* Left Column - Form */}
          <div>
            <p className="reveal-left overline mb-4">Get In Touch</p>
            <h2
              className="reveal-left font-display font-semibold mb-4"
              style={{
                fontSize: 'clamp(30px, 4vw, 48px)',
                letterSpacing: '-1.5px',
                color: 'var(--text-primary)',
              }}
            >
              Let's Work Together
            </h2>
            <p
              className="reveal-left font-body mb-8"
              style={{ fontSize: '16px', color: 'var(--text-secondary)', lineHeight: 1.7 }}
            >
              Have a project in mind? I'd love to hear about it.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="reveal-left">
                <label htmlFor="name" className="font-mono text-xs uppercase sr-only" style={{ color: 'var(--text-muted)', letterSpacing: '1px' }}>
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Your Name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full font-body text-sm transition-all duration-200 focus:outline-none"
                  style={{
                    background: 'transparent',
                    border: '1px solid rgba(240,240,240,0.12)',
                    color: 'var(--text-primary)',
                    padding: '16px',
                    borderRadius: '8px',
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = 'var(--accent-purple)'
                    e.currentTarget.style.boxShadow = '0 0 0 3px rgba(167,139,250,0.1)'
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(240,240,240,0.12)'
                    e.currentTarget.style.boxShadow = 'none'
                  }}
                />
              </div>

              <div className="reveal-left">
                <label htmlFor="email" className="font-mono text-xs uppercase sr-only" style={{ color: 'var(--text-muted)', letterSpacing: '1px' }}>
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Your Email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full font-body text-sm transition-all duration-200 focus:outline-none"
                  style={{
                    background: 'transparent',
                    border: '1px solid rgba(240,240,240,0.12)',
                    color: 'var(--text-primary)',
                    padding: '16px',
                    borderRadius: '8px',
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = 'var(--accent-purple)'
                    e.currentTarget.style.boxShadow = '0 0 0 3px rgba(167,139,250,0.1)'
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(240,240,240,0.12)'
                    e.currentTarget.style.boxShadow = 'none'
                  }}
                />
              </div>

              <div className="reveal-left">
                <label htmlFor="message" className="font-mono text-xs uppercase sr-only" style={{ color: 'var(--text-muted)', letterSpacing: '1px' }}>
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Your Message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full font-body text-sm transition-all duration-200 focus:outline-none resize-none"
                  style={{
                    background: 'transparent',
                    border: '1px solid rgba(240,240,240,0.12)',
                    color: 'var(--text-primary)',
                    padding: '16px',
                    borderRadius: '8px',
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = 'var(--accent-purple)'
                    e.currentTarget.style.boxShadow = '0 0 0 3px rgba(167,139,250,0.1)'
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(240,240,240,0.12)'
                    e.currentTarget.style.boxShadow = 'none'
                  }}
                />
              </div>

              <button
                type="submit"
                className="reveal-left btn-primary w-full justify-center"
                disabled={submitted}
              >
                {submitted ? (
                  <>Message Sent!</>
                ) : (
                  <>
                    <Send size={16} />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Right Column - Info */}
          <div>
            <div className="reveal-right glass-card" style={{ padding: 'var(--card-padding)' }}>
              {/* Info Items */}
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <Mail size={20} style={{ color: 'var(--accent-purple)', marginTop: '2px', flexShrink: 0 }} />
                  <div>
                    <p className="font-mono text-xs uppercase mb-1" style={{ color: 'var(--text-muted)', letterSpacing: '1px' }}>
                      Email
                    </p>
                    <p className="font-body" style={{ color: 'var(--text-primary)', fontSize: '15px' }}>
                      hello@altamashraza.dev
                    </p>
                  </div>
                </div>

                <div style={{ height: '1px', backgroundColor: 'rgba(240,240,240,0.06)' }} />

                <div className="flex items-start gap-4">
                  <MapPin size={20} style={{ color: 'var(--accent-purple)', marginTop: '2px', flexShrink: 0 }} />
                  <div>
                    <p className="font-mono text-xs uppercase mb-1" style={{ color: 'var(--text-muted)', letterSpacing: '1px' }}>
                      Location
                    </p>
                    <p className="font-body" style={{ color: 'var(--text-primary)', fontSize: '15px' }}>
                      Available Worldwide
                    </p>
                  </div>
                </div>

                <div style={{ height: '1px', backgroundColor: 'rgba(240,240,240,0.06)' }} />

                <div className="flex items-start gap-4">
                  <Clock size={20} style={{ color: 'var(--accent-purple)', marginTop: '2px', flexShrink: 0 }} />
                  <div>
                    <p className="font-mono text-xs uppercase mb-1" style={{ color: 'var(--text-muted)', letterSpacing: '1px' }}>
                      Response Time
                    </p>
                    <p className="font-body" style={{ color: 'var(--text-primary)', fontSize: '15px' }}>
                      Within 24 hours
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="reveal-right mt-8">
              <p
                className="font-mono text-xs uppercase mb-4"
                style={{ color: 'var(--text-muted)', letterSpacing: '2px' }}
              >
                Follow Me
              </p>
              <div className="flex gap-3">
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
        </div>
      </div>
    </section>
  )
}
