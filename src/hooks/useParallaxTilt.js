import { useEffect, useRef } from 'react'

export default function useParallaxTilt({ intensity = 8, max = 12 } = {}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let raf = 0
    const update = () => {
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight
      const centerOffset = (rect.top + rect.height / 2 - vh / 2) / vh
      const clamped = Math.max(-1, Math.min(1, centerOffset))
      const rotateX = clamped * intensity
      const translateY = -clamped * max
      el.style.transform = `perspective(1200px) rotateX(${rotateX}deg) translateY(${translateY}px)`
    }

    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [intensity, max])

  return ref
}
