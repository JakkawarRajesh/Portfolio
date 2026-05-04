import { useEffect, useRef } from 'react'

function useAnim() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ob = new IntersectionObserver(function(entries) {
      if (entries[0].isIntersecting) {
        el.classList.add('is-visible')
        ob.disconnect()
      }
    }, { threshold: 0.15 })
    ob.observe(el)
    return function() { ob.disconnect() }
  }, [])
  return ref
}

export default function Footer() {
  const ref = useAnim()
  return (
    <footer ref={ref} className="animate-on-scroll fade-up py-8 px-6 text-center"
      style={{ background: '#1C1C1C', borderTop: '1px solid #2B2B2B' }}>
      <p className="text-sm mb-1" style={{ color: '#6B7280' }}>
        Designed & Built by <span style={{ color: '#E5E7EB' }}>J Rajesh</span> · © {new Date().getFullYear()}
      </p>
      <p className="text-xs" style={{ color: '#4B5563' }}>
        Built with React, Tailwind CSS & AI assistance
      </p>
    </footer>
  )
}
