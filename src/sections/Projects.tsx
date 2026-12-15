import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ExternalLink } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

interface Project {
  image: string
  title: string
  description: string
  tags: string[]
  liveUrl: string
}

const projects: Project[] = [
  {
    image: 'project-personal-intro.jpg',
    title: 'Personal Introduction Website',
    description:
      'A beautifully designed personal introduction website built to showcase identity, skills, and passion for web development. Features smooth animations and a modern dark aesthetic.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://dev-altamash-intro.pantheonsite.io/',
  },
  {
    image: 'project-developer-portfolio.jpg',
    title: 'Developer Portfolio',
    description:
      'A comprehensive developer portfolio website featuring multiple sections, project showcases, and interactive elements. Built with responsive design principles and optimized for performance.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Responsive Design'],
    liveUrl: 'https://altamash-raza-developer.netlify.app/',
  },
]

export default function Projects() {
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

      const cards = el.querySelectorAll('.project-card')
      gsap.fromTo(
        cards,
        { y: 40, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el.querySelector('.projects-grid'),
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
      id="projects"
      style={{
        backgroundColor: 'var(--bg-primary)',
        paddingTop: 'var(--section-padding-y)',
        paddingBottom: 'var(--section-padding-y)',
      }}
    >
      <div className="section-container">
        {/* Header */}
        <div className="mb-16">
          <p className="reveal-header overline mb-4">Portfolio</p>
          <h2
            className="reveal-header font-display font-semibold"
            style={{
              fontSize: 'clamp(30px, 4vw, 48px)',
              letterSpacing: '-1.5px',
              color: 'var(--text-primary)',
            }}
          >
            Featured Projects
          </h2>
          <p
            className="reveal-header font-body mt-4"
            style={{ fontSize: '16px', color: 'var(--text-secondary)' }}
          >
            A selection of my recent work
          </p>
        </div>

        {/* Projects Grid */}
        <div className="projects-grid grid md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.title}
              className="project-card glass-card overflow-hidden group"
              style={{ padding: 0 }}
            >
              {/* Image */}
              <div
                className="overflow-hidden"
                style={{ aspectRatio: '16/9', borderRadius: 'var(--card-radius) var(--card-radius) 0 0' }}
              >
                <img
                  src={`${import.meta.env.BASE_URL}${project.image}`}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                />
              </div>

              {/* Content */}
              <div style={{ padding: 'var(--card-padding)' }}>
                <h3
                  className="font-display font-semibold"
                  style={{ fontSize: '20px', color: 'var(--text-primary)' }}
                >
                  {project.title}
                </h3>

                <p
                  className="font-body mt-3"
                  style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.7 }}
                >
                  {project.description}
                </p>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2 mt-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono"
                      style={{
                        fontSize: '11px',
                        background: 'rgba(167,139,250,0.1)',
                        color: 'var(--accent-purple)',
                        padding: '4px 10px',
                        borderRadius: '4px',
                        letterSpacing: '0.5px',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                <div className="flex gap-6 mt-6">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 font-body text-sm font-medium transition-colors duration-200"
                    style={{ color: 'var(--accent-cyan)' }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--text-primary)' }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--accent-cyan)' }}
                  >
                    <ExternalLink size={14} />
                    Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
