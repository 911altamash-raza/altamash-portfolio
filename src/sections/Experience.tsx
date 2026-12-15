import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface TimelineItem {
  title: string
  description: string
}

const timelineItems: TimelineItem[] = [
  {
    title: 'Started Learning Web Development',
    description: 'Began my journey into the world of web development with a passion for creating and curiosity about how the web works.',
  },
  {
    title: 'Mastered HTML & CSS',
    description: 'Built a strong foundation in semantic HTML and modern CSS, learning to create beautiful, structured web pages from scratch.',
  },
  {
    title: 'Learned JavaScript',
    description: 'Added interactivity and dynamic behavior to my projects, unlocking the power of modern web development.',
  },
  {
    title: 'Built Portfolio Projects',
    description: 'Applied my skills to real-world projects, creating professional websites and portfolios that showcase my abilities.',
  },
  {
    title: 'Started AI Automation Learning',
    description: 'Expanded my skillset into AI and automation, exploring ChatGPT, prompt engineering, and AI-powered content creation.',
  },
  {
    title: 'Future: Full-Stack Developer',
    description: 'Continuing to grow and evolve, with the goal of becoming a full-stack developer who bridges design, frontend, and backend technologies.',
  },
]

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const pathRef = useRef<SVGPathElement>(null)
  const glowRef = useRef<SVGPathElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const svg = svgRef.current
    const path = pathRef.current
    const glow = glowRef.current
    if (!section || !svg || !path || !glow) return

    const guidePath = svg.querySelector('#timeline-guide') as SVGPathElement
    if (!guidePath) return

    const pathLength = guidePath.getTotalLength()

    // Set initial state
    path.style.strokeDasharray = `${pathLength}`
    path.style.strokeDashoffset = `${pathLength}`
    glow.style.strokeDasharray = `${pathLength}`
    glow.style.strokeDashoffset = `${pathLength}`

    const ctx = gsap.context(() => {
      // Animate the line drawing on scroll
      ScrollTrigger.create({
        trigger: section,
        start: 'top center',
        end: 'bottom center',
        scrub: 0.5,
        onUpdate: (self) => {
          const progress = self.progress
          const offset = pathLength * (1 - progress)
          path.style.strokeDashoffset = `${offset}`
          glow.style.strokeDashoffset = `${offset}`

          // Activate nodes based on progress
          const nodes = section.querySelectorAll('.timeline-node')
          nodes.forEach((node, i) => {
            const threshold = (i + 0.5) / timelineItems.length
            if (progress >= threshold) {
              node.classList.add('node-active')
            } else {
              node.classList.remove('node-active')
            }
          })
        },
      })

      // Card entrance animations
      const cards = section.querySelectorAll('.timeline-card')
      cards.forEach((card, i) => {
        const isLeft = i % 2 === 0
        gsap.fromTo(
          card,
          { x: isLeft ? -40 : 40, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.6,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        )
      })
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="experience"
      style={{
        background: 'var(--gradient-section)',
        paddingTop: 'var(--section-padding-y)',
        paddingBottom: 'var(--section-padding-y)',
      }}
    >
      <div className="section-container">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="overline mb-4">My Journey</p>
          <h2
            className="font-display font-semibold"
            style={{
              fontSize: 'clamp(30px, 4vw, 48px)',
              letterSpacing: '-1.5px',
              color: 'var(--text-primary)',
            }}
          >
            Experience & Learning Path
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* SVG Line */}
          <svg
            ref={svgRef}
            className="absolute left-1/2 -translate-x-1/2 top-0 h-full w-[100px] hidden lg:block"
            viewBox="0 0 100 500"
            preserveAspectRatio="none"
            style={{ zIndex: 1 }}
          >
            {/* Invisible guide path */}
            <path
              id="timeline-guide"
              d="M50,0 C50,50 50,50 50,100 C50,150 20,150 20,200 C20,250 80,250 80,300 C80,350 50,350 50,400 C50,450 50,450 50,500"
              fill="none"
              stroke="transparent"
            />
            {/* Glow layer */}
            <path
              ref={glowRef}
              d="M50,0 C50,50 50,50 50,100 C50,150 20,150 20,200 C20,250 80,250 80,300 C80,350 50,350 50,400 C50,450 50,450 50,500"
              fill="none"
              stroke="#A78BFA"
              strokeWidth="6"
              opacity="0.2"
              style={{ filter: 'drop-shadow(0 0 12px #A78BFA)' }}
            />
            {/* Main stroke */}
            <path
              ref={pathRef}
              d="M50,0 C50,50 50,50 50,100 C50,150 20,150 20,200 C20,250 80,250 80,300 C80,350 50,350 50,400 C50,450 50,450 50,500"
              fill="none"
              stroke="#A78BFA"
              strokeWidth="2"
              style={{ filter: 'drop-shadow(0 0 4px #A78BFA)' }}
            />
          </svg>

          {/* Mobile vertical line */}
          <div
            className="absolute left-4 lg:hidden top-0 bottom-0 w-[2px]"
            style={{ backgroundColor: 'rgba(167,139,250,0.3)' }}
          />

          {/* Timeline Items */}
          <div className="relative space-y-12 lg:space-y-0" style={{ zIndex: 2 }}>
            {timelineItems.map((item, i) => {
              const isLeft = i % 2 === 0
              return (
                <div
                  key={item.title}
                  className={`relative lg:grid lg:grid-cols-2 lg:gap-8 ${
                    i > 0 ? 'lg:mt-[-20px]' : ''
                  }`}
                  style={{ minHeight: i === timelineItems.length - 1 ? 'auto' : undefined }}
                >
                  {/* Node */}
                  <div
                    className={`timeline-node absolute left-4 lg:left-1/2 w-3 h-3 rounded-full -translate-x-1/2 transition-all duration-300`}
                    style={{
                      top: '24px',
                      backgroundColor: 'var(--text-muted)',
                      boxShadow: 'none',
                    }}
                  />

                  {/* Card */}
                  <div
                    className={`timeline-card glass-card ml-10 lg:ml-0 ${
                      isLeft ? 'lg:col-start-1 lg:mr-auto lg:max-w-[380px]' : 'lg:col-start-2 lg:ml-auto lg:max-w-[380px]'
                    }`}
                    style={{ padding: '24px' }}
                  >
                    <h3
                      className="font-display font-semibold"
                      style={{ fontSize: '18px', color: 'var(--text-primary)' }}
                    >
                      {item.title}
                    </h3>
                    <p
                      className="font-body mt-2"
                      style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.7 }}
                    >
                      {item.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      <style>{`
        .node-active {
          background-color: var(--accent-purple) !important;
          box-shadow: 0 0 12px rgba(167,139,250,0.8) !important;
          transform: translateX(-50%) scale(1.3) !important;
        }
      `}</style>
    </section>
  )
}
