import { useEffect, useState } from 'react'

const SECTIONS = [
  { id: 'home', label: 'Home' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const observers = SECTIONS.map(({ id }) => {
      const el = document.getElementById(id)
      if (!el) return null
      const ob = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(id) },
        { rootMargin: '-40% 0px -55% 0px', threshold: 0 },
      )
      ob.observe(el)
      return ob
    })
    return () => observers.forEach(ob => ob && ob.disconnect())
  }, [])

  return (
    <>
      {/* Top horizontal progress line */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          height: '2px',
          width: `${progress}%`,
          background: 'linear-gradient(90deg, #E5E7EB 0%, #FFFFFF 100%)',
          zIndex: 100,
          transition: 'width 0.1s linear',
          boxShadow: '0 0 10px rgba(255,255,255,0.4)',
        }}
      />

      {/* Right side section markers */}
      <nav
        aria-label="Section navigation"
        className="hidden md:flex"
        style={{
          position: 'fixed',
          right: '24px',
          top: '50%',
          transform: 'translateY(-50%)',
          flexDirection: 'column',
          gap: '20px',
          zIndex: 90,
          alignItems: 'flex-end',
        }}
      >
        {/* Vertical trail line */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            right: '5px',
            top: '-12px',
            bottom: '-12px',
            width: '1px',
            background: 'rgba(75, 85, 99, 0.4)',
          }}
        />
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            right: '5px',
            top: '-12px',
            height: `${progress}%`,
            width: '1px',
            background: 'linear-gradient(to bottom, transparent, #FFFFFF)',
            transition: 'height 0.15s linear',
          }}
        />

        {SECTIONS.map(({ id, label }) => {
          const isActive = active === id
          return (
            <a
              key={id}
              href={`#${id}`}
              aria-label={`Jump to ${label}`}
              className="scroll-dot-wrap"
              style={{
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                textDecoration: 'none',
              }}
            >
              <span
                className="scroll-dot-label"
                style={{
                  fontSize: '11px',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  color: isActive ? '#FFFFFF' : '#6B7280',
                  opacity: isActive ? 1 : 0,
                  transform: isActive ? 'translateX(0)' : 'translateX(8px)',
                  transition: 'opacity 0.3s, transform 0.3s, color 0.3s',
                  pointerEvents: 'none',
                  fontWeight: 500,
                }}
              >
                {label}
              </span>
              <span
                aria-hidden="true"
                style={{
                  width: isActive ? '12px' : '8px',
                  height: isActive ? '12px' : '8px',
                  borderRadius: '50%',
                  background: isActive ? '#FFFFFF' : 'transparent',
                  border: isActive ? '1px solid #FFFFFF' : '1px solid #6B7280',
                  boxShadow: isActive ? '0 0 12px rgba(255,255,255,0.6)' : 'none',
                  transition: 'all 0.3s cubic-bezier(0.22, 1, 0.36, 1)',
                  zIndex: 1,
                }}
              />
            </a>
          )
        })}
      </nav>
    </>
  )
}
