import { useEffect, useRef, useState } from 'react'

const SECTIONS = [
  { id: 'home', code: '01', label: 'Intro' },
  { id: 'experience', code: '02', label: 'Experience' },
  { id: 'projects', code: '03', label: 'Projects' },
  { id: 'skills', code: '04', label: 'Skills' },
  { id: 'contact', code: '05', label: 'Contact' },
]

export default function ScrollProgress() {
  const topBarRef = useRef(null)
  const [active, setActive] = useState('home')
  const activeItem = SECTIONS.find((item) => item.id === active) || SECTIONS[0]

  useEffect(() => {
    let maxScroll = 1
    let vh = window.innerHeight
    let sectionOffsets = SECTIONS.map((s) => ({ id: s.id, top: 0 }))

    const measure = () => {
      vh = window.innerHeight
      maxScroll = Math.max(1, document.documentElement.scrollHeight - vh)
      const sy = window.scrollY
      sectionOffsets = SECTIONS.map(({ id }) => {
        const el = document.getElementById(id)
        return { id, top: el ? el.getBoundingClientRect().top + sy : 0 }
      })
    }

    const onScroll = () => {
      const scrollY = window.scrollY
      const p = Math.max(0, Math.min(1, scrollY / maxScroll))

      if (topBarRef.current) {
        topBarRef.current.style.transform = `scaleX(${p.toFixed(4)})`
      }

      if (maxScroll > 1 && scrollY >= maxScroll - 32) {
        setActive((prev) => (prev === 'contact' ? prev : 'contact'))
        return
      }

      const threshold = scrollY + vh * 0.36
      let currentId = sectionOffsets[0].id
      for (const item of sectionOffsets) {
        if (item.top <= threshold) {
          currentId = item.id
        }
      }
      setActive((prev) => (prev === currentId ? prev : currentId))
    }

    measure()
    onScroll()

    const ro = new ResizeObserver(() => {
      measure()
      onScroll()
    })
    ro.observe(document.body)

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', measure, { passive: true })
    return () => {
      ro.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', measure)
    }
  }, [])

  return (
    <>
      <div
        ref={topBarRef}
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2px] z-[60] pointer-events-none origin-left"
        style={{
          backgroundColor: 'var(--accent)',
          transform: 'scaleX(0)',
        }}
      />

      <nav
        aria-label="Section index"
        className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-4"
      >
        {SECTIONS.map(({ id, code, label }) => {
          const isActive = active === id
          return (
            <a
              key={id}
              href={`#${id}`}
              aria-label={`Jump to ${label}`}
              className="group flex items-center gap-3 py-1 text-right"
            >
              <span
                className="font-mono-tabular text-[12px] transition-colors duration-150"
                style={{ color: isActive ? 'var(--text-primary)' : 'var(--text-muted)' }}
              >
                <span className="hidden 2xl:inline mr-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                  {label}
                </span>
                {code}
              </span>
              <span
                aria-hidden="true"
                className="block h-[2px] transition-[width,background-color] duration-200"
                style={{
                  width: isActive ? '22px' : '10px',
                  backgroundColor: isActive ? 'var(--accent)' : 'rgba(156, 163, 175, 0.28)',
                }}
              />
            </a>
          )
        })}
      </nav>

      <div
        className="hidden lg:flex fixed left-6 bottom-5 z-40 items-center gap-3 px-3 py-2 rounded-full border backdrop-blur-md"
        style={{
          backgroundColor: 'rgba(16, 17, 20, 0.72)',
          borderColor: 'rgba(255, 255, 255, 0.1)',
        }}
        aria-live="polite"
      >
        <span
          aria-hidden="true"
          className="w-1.5 h-1.5 rounded-full"
          style={{
            backgroundColor: 'var(--accent)',
            boxShadow: '0 0 12px rgba(45, 212, 191, 0.8)',
          }}
        />
        <span
          className="font-mono-tabular text-[10px] text-[#FFFFFF]"
        >
          {activeItem.code} / {activeItem.label.toUpperCase()}
        </span>
      </div>
    </>
  )
}
