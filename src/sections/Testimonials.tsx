import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Quote } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

interface Testimonial {
  quote: string
  name: string
  role: string
}

const testimonials: Testimonial[] = [
  {
    quote: "Altamash delivered an exceptional website that exceeded our expectations. His attention to detail, creative vision, and technical skills resulted in a stunning portfolio that perfectly represents our brand. The entire process was smooth and professional.",
    name: 'Sarah Mitchell',
    role: 'Creative Director, DesignStudio',
  },
  {
    quote: "Working with Altamash was a game-changer for our startup. He understood our vision immediately and translated it into a sleek, modern website that our users love. Highly recommend his services.",
    name: 'James Rodriguez',
    role: 'Startup Founder',
  },
  {
    quote: "Altamash's ability to blend beautiful design with clean, functional code is remarkable. He's a rare talent who truly understands both sides of web development. A pleasure to work with.",
    name: 'Emily Chen',
    role: 'Product Manager',
  },
]

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0)
  const sectionRef = useRef<HTMLElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelector('.testimonial-card'),
        { scale: 0.95, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 75%',
            toggleActions: 'play none none none',
          },
        }
      )

      const header = el.querySelectorAll('.reveal-header')
      gsap.fromTo(
        header,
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

  const handleDotClick = (index: number) => {
    if (index === activeIndex) return
    const card = cardRef.current
    if (!card) return

    gsap.to(card, {
      opacity: 0,
      duration: 0.15,
      onComplete: () => {
        setActiveIndex(index)
        gsap.to(card, { opacity: 1, duration: 0.15 })
      },
    })
  }

  const current = testimonials[activeIndex]

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      style={{
        background: 'var(--gradient-section)',
        paddingTop: 'var(--section-padding-y)',
        paddingBottom: 'var(--section-padding-y)',
      }}
    >
      <div className="section-container">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="reveal-header overline mb-4">Testimonials</p>
          <h2
            className="reveal-header font-display font-semibold"
            style={{
              fontSize: 'clamp(30px, 4vw, 48px)',
              letterSpacing: '-1.5px',
              color: 'var(--text-primary)',
            }}
          >
            What People Say
          </h2>
        </div>

        {/* Testimonial Card */}
        <div className="flex justify-center">
          <div
            ref={cardRef}
            className="testimonial-card glass-card relative"
            style={{
              padding: '48px',
              maxWidth: '700px',
              width: '100%',
            }}
          >
            {/* Quote Icon */}
            <Quote
              size={48}
              style={{
                color: 'var(--accent-purple)',
                opacity: 0.3,
                position: 'absolute',
                top: '32px',
                left: '32px',
              }}
            />

            <div className="mt-8">
              <p
                className="font-body italic"
                style={{
                  fontSize: '18px',
                  color: 'var(--text-primary)',
                  lineHeight: 1.8,
                }}
              >
                "{current.quote}"
              </p>

              <div className="flex items-center gap-4 mt-8">
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center font-display font-bold text-lg"
                  style={{
                    background: 'var(--gradient-hero)',
                    color: 'var(--bg-primary)',
                  }}
                >
                  {current.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <p
                    className="font-display font-semibold"
                    style={{ fontSize: '16px', color: 'var(--text-primary)' }}
                  >
                    {current.name}
                  </p>
                  <p
                    className="font-body"
                    style={{ fontSize: '14px', color: 'var(--text-secondary)' }}
                  >
                    {current.role}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => handleDotClick(i)}
              className="w-2.5 h-2.5 rounded-full transition-all duration-300"
              style={{
                backgroundColor: i === activeIndex ? 'var(--accent-purple)' : 'rgba(240,240,240,0.2)',
                transform: i === activeIndex ? 'scale(1.2)' : 'scale(1)',
              }}
              aria-label={`View testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
