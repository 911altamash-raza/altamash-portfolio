import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface ScrollRevealOptions {
  y?: number
  x?: number
  scale?: number
  duration?: number
  stagger?: number
  delay?: number
  start?: string
  ease?: string
}

export function useScrollReveal<T extends HTMLElement>(
  options: ScrollRevealOptions = {}
) {
  const ref = useRef<T>(null)
  const {
    y = 40,
    x = 0,
    scale = 1,
    duration = 0.8,
    stagger = 0.1,
    delay = 0,
    start = 'top 80%',
    ease = 'power3.out',
  } = options

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const children = el.querySelectorAll('.reveal-item')
    const targets = children.length > 0 ? Array.from(children) : [el]

    gsap.set(targets, { y, x, scale, opacity: 0 })

    const ctx = gsap.context(() => {
      gsap.to(targets, {
        y: 0,
        x: 0,
        scale: 1,
        opacity: 1,
        duration,
        stagger,
        delay,
        ease,
        scrollTrigger: {
          trigger: el,
          start,
          toggleActions: 'play none none none',
        },
      })
    }, el)

    return () => ctx.revert()
  }, [y, x, scale, duration, stagger, delay, start, ease])

  return ref
}
