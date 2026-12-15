import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Disable on touch devices
    if (window.matchMedia('(pointer: coarse)').matches) return
    if (window.innerWidth < 1024) return

    const cursor = cursorRef.current
    const ring = ringRef.current
    if (!cursor || !ring) return

    let mouseX = 0
    let mouseY = 0
    let cursorX = 0
    let cursorY = 0
    let ringX = 0
    let ringY = 0
    let rafId = 0

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
    }

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const isInteractive =
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA'

      if (isInteractive) {
        ring.style.width = '40px'
        ring.style.height = '40px'
        ring.style.borderColor = 'var(--accent-purple)'
        ring.style.backgroundColor = 'rgba(167,139,250,0.05)'
        cursor.style.opacity = '0'
      } else {
        ring.style.width = '24px'
        ring.style.height = '24px'
        ring.style.borderColor = 'var(--accent-purple)'
        ring.style.backgroundColor = 'transparent'
        cursor.style.opacity = '1'
      }
    }

    const animate = () => {
      cursorX += (mouseX - cursorX) * 0.15
      cursorY += (mouseY - cursorY) * 0.15
      ringX += (mouseX - ringX) * 0.08
      ringY += (mouseY - ringY) * 0.08

      cursor.style.transform = `translate(${cursorX - 6}px, ${cursorY - 6}px)`
      ring.style.transform = `translate(${ringX - 12}px, ${ringY - 12}px)`

      rafId = requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseover', handleMouseOver)
    rafId = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseover', handleMouseOver)
      cancelAnimationFrame(rafId)
    }
  }, [])

  // Don't render on touch devices
  if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
    return null
  }

  return (
    <>
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 pointer-events-none z-[9998] hidden lg:block"
        style={{
          width: '12px',
          height: '12px',
          borderRadius: '50%',
          backgroundColor: 'var(--accent-purple)',
          mixBlendMode: 'difference',
          transition: 'opacity 0.2s',
        }}
      />
      <div
        ref={ringRef}
        className="fixed top-0 left-0 pointer-events-none z-[9998] hidden lg:block"
        style={{
          width: '24px',
          height: '24px',
          borderRadius: '50%',
          border: '1.5px solid var(--accent-purple)',
          mixBlendMode: 'difference',
          transition: 'width 0.3s, height 0.3s, border-color 0.3s, background-color 0.3s',
        }}
      />
    </>
  )
}
