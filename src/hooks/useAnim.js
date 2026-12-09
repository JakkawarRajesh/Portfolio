import { useEffect, useRef } from 'react'

// Pure async IntersectionObserver (zero per-pixel scroll listeners or layout reads)
export default function useAnim() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.classList.add('is-visible')
      return undefined
    }

    const rect = el.getBoundingClientRect()
    if (rect.top <= window.innerHeight * 0.96) {
      el.classList.add('is-visible')
      return undefined
    }

    const ob = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          el.classList.add('is-visible')
          ob.disconnect()
        }
      },
      { threshold: 0.01, rootMargin: '60px 0px -12px 0px' },
    )

    ob.observe(el)
    return () => ob.disconnect()
  }, [])

  return ref
}
