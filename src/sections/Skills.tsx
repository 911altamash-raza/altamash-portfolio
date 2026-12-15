import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Code2, Palette, Cpu } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

interface Skill {
  name: string
  level: number
}

interface SkillCategory {
  icon: LucideIcon
  title: string
  skills: Skill[]
}

const skillCategories: SkillCategory[] = [
  {
    icon: Code2,
    title: 'Frontend Development',
    skills: [
      { name: 'HTML5', level: 95 },
      { name: 'CSS3', level: 90 },
      { name: 'JavaScript', level: 85 },
      { name: 'Tailwind CSS', level: 88 },
      { name: 'Responsive Design', level: 92 },
    ],
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    skills: [
      { name: 'Canva', level: 90 },
      { name: 'UI Design', level: 85 },
      { name: 'Landing Page Design', level: 92 },
      { name: 'Wireframing', level: 80 },
      { name: 'Prototyping', level: 78 },
    ],
  },
  {
    icon: Cpu,
    title: 'AI & Automation',
    skills: [
      { name: 'ChatGPT', level: 88 },
      { name: 'Prompt Engineering', level: 85 },
      { name: 'AI Automation', level: 75 },
      { name: 'AI Content Creation', level: 82 },
    ],
  },
]

function SkillBar({ skill, index }: { skill: Skill; index: number }) {
  const barRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const bar = barRef.current
    if (!bar) return

    const fill = bar.querySelector('.skill-fill') as HTMLElement
    if (!fill) return

    gsap.fromTo(
      fill,
      { width: '0%' },
      {
        width: `${skill.level}%`,
        duration: 1.2,
        ease: 'power2.out',
        delay: index * 0.1,
        scrollTrigger: {
          trigger: bar,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      }
    )
  }, [skill.level, index])

  return (
    <div ref={barRef} className="mb-4 last:mb-0">
      <div className="flex justify-between items-center mb-2">
        <span
          className="font-body text-sm"
          style={{ color: 'var(--text-primary)' }}
        >
          {skill.name}
        </span>
        <span
          className="font-mono text-xs"
          style={{ color: 'var(--accent-purple)' }}
        >
          {skill.level}%
        </span>
      </div>
      <div
        className="w-full h-1 rounded-full"
        style={{ backgroundColor: 'rgba(240,240,240,0.08)' }}
      >
        <div
          className="skill-fill h-full rounded-full"
          style={{
            background: 'var(--gradient-hero)',
            width: '0%',
          }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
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

      const cards = el.querySelectorAll('.skill-card')
      gsap.fromTo(
        cards,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el.querySelector('.skills-grid'),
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
      id="skills"
      style={{
        background: 'var(--gradient-section)',
        paddingTop: 'var(--section-padding-y)',
        paddingBottom: 'var(--section-padding-y)',
      }}
    >
      <div className="section-container">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="reveal-header overline mb-4">My Expertise</p>
          <h2
            className="reveal-header font-display font-semibold"
            style={{
              fontSize: 'clamp(30px, 4vw, 48px)',
              letterSpacing: '-1.5px',
              color: 'var(--text-primary)',
            }}
          >
            Skills & Technologies
          </h2>
          <p
            className="reveal-header font-body mt-4 mx-auto"
            style={{
              fontSize: '16px',
              color: 'var(--text-secondary)',
              maxWidth: '480px',
            }}
          >
            A constantly evolving toolkit shaped by passion and practice
          </p>
        </div>

        {/* Skills Grid */}
        <div className="skills-grid grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category) => (
            <div key={category.title} className="skill-card glass-card" style={{ padding: 'var(--card-padding)' }}>
              <div
                className="flex items-center gap-3 mb-6"
              >
                <div
                  className="flex items-center justify-center w-12 h-12 rounded-xl"
                  style={{
                    background: 'rgba(167,139,250,0.1)',
                    border: '1px solid rgba(167,139,250,0.15)',
                  }}
                >
                  <category.icon size={22} style={{ color: 'var(--accent-purple)' }} strokeWidth={1.5} />
                </div>
                <h3
                  className="font-display font-semibold"
                  style={{ fontSize: '20px', color: 'var(--text-primary)' }}
                >
                  {category.title}
                </h3>
              </div>

              {category.skills.map((skill, i) => (
                <SkillBar key={skill.name} skill={skill} index={i} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
