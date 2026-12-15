import { useEffect } from 'react'
import type { RefObject } from 'react'

export function useTilt(cardRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const card = cardRef.current
    if (!card) return

    const handleMouseMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width - 0.5
      const y = (e.clientY - rect.top) / rect.height - 0.5
      card.style.transform = `perspective(1000px) rotateX(${-y * 10}deg) rotateY(${x * 10}deg) scale3d(1.02, 1.02, 1.02)`

      const img = card.querySelector('img') as HTMLElement
      if (img) {
        img.style.transform = `translateX(${-x * 20}px) translateY(${-y * 20}px)`
      }
    }

    const handleMouseLeave = () => {
      card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)'
      const img = card.querySelector('img') as HTMLElement
      if (img) {
        img.style.transform = 'translateX(0) translateY(0)'
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    card.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      card.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [cardRef])
}
