import { useEffect, useRef } from 'react'

// Caches element metrics on resize so scroll listener executes zero DOM layout reads
export default function useScrollProgress() {
  const containerRef = useRef(null)
  const barRef = useRef(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return undefined

    let startScroll = 0
    let span = 1

    const measure = () => {
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight
      const elTop = rect.top + window.scrollY
      startScroll = elTop - vh * 0.8
      span = Math.max(1, rect.height + vh * 0.5)
    }

    const updateBar = () => {
      const bar = barRef.current
      if (!bar) return
      const p = Math.max(0, Math.min(1, (window.scrollY - startScroll) / span))
      bar.style.transform = `scaleY(${p.toFixed(4)})`
    }

    measure()
    updateBar()

    const ro = new ResizeObserver(() => {
      measure()
      updateBar()
    })
    ro.observe(el)

    window.addEventListener('scroll', updateBar, { passive: true })
    window.addEventListener('resize', measure, { passive: true })
    return () => {
      ro.disconnect()
      window.removeEventListener('scroll', updateBar)
      window.removeEventListener('resize', measure)
    }
  }, [])

  return [containerRef, barRef]
}
