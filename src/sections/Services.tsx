import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Globe, Layout, Smartphone, PenTool, Sparkles } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

interface Service {
  icon: LucideIcon
  title: string
  description: string
}

const services: Service[] = [
  {
    icon: Globe,
    title: 'Portfolio Website Development',
    description: 'Custom-built portfolio websites that showcase your work with stunning design and smooth interactions.',
  },
  {
    icon: Layout,
    title: 'Landing Page Design',
    description: 'High-converting landing pages designed to capture attention and drive action.',
  },
  {
    icon: Smartphone,
    title: 'Responsive Website Design',
    description: 'Websites that look and perform beautifully on every device, from mobile to desktop.',
  },
  {
    icon: PenTool,
    title: 'UI/UX Design',
    description: 'User-centered interface design that balances aesthetics with functionality and usability.',
  },
  {
    icon: Sparkles,
    title: 'AI Content Assistance',
    description: 'Leveraging AI tools to enhance content creation, from copywriting to visual design elements.',
  },
]

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const ctx = gsap.context(() => {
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

      const cards = el.querySelectorAll('.service-card')
      gsap.fromTo(
        cards,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el.querySelector('.services-grid'),
            start: 'top 75%',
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
      id="services"
      style={{
        backgroundColor: 'var(--bg-primary)',
        paddingTop: 'var(--section-padding-y)',
        paddingBottom: 'var(--section-padding-y)',
      }}
    >
      <div className="section-container">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="reveal-header overline mb-4">What I Do</p>
          <h2
            className="reveal-header font-display font-semibold"
            style={{
              fontSize: 'clamp(30px, 4vw, 48px)',
              letterSpacing: '-1.5px',
              color: 'var(--text-primary)',
            }}
          >
            Services I Offer
          </h2>
          <p
            className="reveal-header font-body mt-4 mx-auto"
            style={{
              fontSize: '16px',
              color: 'var(--text-secondary)',
              maxWidth: '400px',
            }}
          >
            Ready to bring your ideas to life
          </p>
        </div>

        {/* Services Grid - 3+2 layout */}
        <div className="services-grid grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <div
              key={service.title}
              className={`service-card glass-card text-center group ${
                i >= 3 ? 'lg:col-span-1 md:last:col-span-2 lg:last:col-span-1' : ''
              }`}
              style={{ padding: 'var(--card-padding)' }}
            >
              <div
                className="flex items-center justify-center w-16 h-16 rounded-full mx-auto transition-all duration-300 group-hover:scale-110"
                style={{
                  background: 'rgba(167,139,250,0.08)',
                  border: '1px solid rgba(167,139,250,0.15)',
                }}
              >
                <service.icon
                  size={28}
                  style={{ color: 'var(--accent-purple)' }}
                  strokeWidth={1.5}
                />
              </div>

              <h3
                className="font-display font-semibold mt-5"
                style={{ fontSize: '18px', color: 'var(--text-primary)' }}
              >
                {service.title}
              </h3>

              <p
                className="font-body mt-3"
                style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.7 }}
              >
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
