import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useTilt } from '../hooks/useTilt'

gsap.registerPlugin(ScrollTrigger)

export default function About() {
  const sectionRef = useRef<HTMLElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  useTilt(cardRef)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const ctx = gsap.context(() => {
      const items = el.querySelectorAll('.reveal-item')
      gsap.fromTo(
        items,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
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

  return (
    <section
      ref={sectionRef}
      id="about"
      style={{
        backgroundColor: 'var(--bg-primary)',
        paddingTop: 'var(--section-padding-y)',
        paddingBottom: 'var(--section-padding-y)',
      }}
    >
      <div className="section-container">
        <div className="grid lg:grid-cols-[45%_55%] gap-12 lg:gap-16 items-center">
          {/* Left Column - Text */}
          <div>
            <p className="reveal-item overline mb-4">About Me</p>

            <h2
              className="reveal-item font-display font-semibold mb-6"
              style={{
                fontSize: 'clamp(30px, 4vw, 48px)',
                letterSpacing: '-1.5px',
                lineHeight: 1.2,
                color: 'var(--text-primary)',
              }}
            >
              Passionate about creating
              <br />
              <span className="gradient-text">beautiful web experiences</span>
            </h2>

            <div className="space-y-4">
              <p
                className="reveal-item font-body"
                style={{ fontSize: '16px', color: 'var(--text-secondary)', lineHeight: 1.7 }}
              >
                I'm Altamash Raza, a dedicated front-end developer and web designer with a deep
                passion for crafting pixel-perfect, user-centered digital experiences. My journey
                into web development started with curiosity and has evolved into a relentless pursuit
                of excellence.
              </p>

              <p
                className="reveal-item font-body"
                style={{ fontSize: '16px', color: 'var(--text-secondary)', lineHeight: 1.7 }}
              >
                Beyond traditional web development, I'm deeply fascinated by the potential of AI and
                automation. I'm actively learning AI automation, prompt engineering, and exploring how
                artificial intelligence can enhance the way we build and interact with the web.
              </p>

              <p
                className="reveal-item font-body"
                style={{ fontSize: '16px', color: 'var(--text-secondary)', lineHeight: 1.7 }}
              >
                I believe in the power of clean code, thoughtful design, and continuous learning.
                Every project is an opportunity to solve problems creatively and push the boundaries
                of what's possible on the web.
              </p>
            </div>

            {/* Quote Box */}
            <div
              className="reveal-item glass-card mt-8"
              style={{
                borderLeft: '3px solid var(--accent-purple)',
                padding: '24px 28px',
              }}
            >
              <p
                className="font-body italic"
                style={{ fontSize: '16px', color: 'var(--text-primary)', lineHeight: 1.7 }}
              >
                "The best way to predict the future is to create it."
              </p>
              <p
                className="font-mono mt-2"
                style={{ fontSize: '12px', color: 'var(--text-muted)', letterSpacing: '0.5px' }}
              >
                — Peter Drucker
              </p>
            </div>
          </div>

          {/* Right Column - Image Card with Tilt */}
          <div className="reveal-item flex justify-center lg:justify-end">
            <div
              ref={cardRef}
              className="glass-card overflow-hidden"
              style={{
                transformStyle: 'preserve-3d',
                transition: 'transform 0.15s ease-out',
                willChange: 'transform',
                maxWidth: '420px',
                width: '100%',
              }}
            >
              <div
                className="relative overflow-hidden"
                style={{
                  aspectRatio: '4/5',
                  background: 'radial-gradient(ellipse at 50% 35%, rgba(167,139,250,0.2), transparent 58%), linear-gradient(160deg, #171923, #0b0c10)',
                }}
              >
                <img
                  src={`${import.meta.env.BASE_URL}altamash-portrait.png`}
                  alt="Portrait of Altamash Raza"
                  className="absolute inset-0 h-full w-full object-contain object-bottom transition-transform duration-300"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
