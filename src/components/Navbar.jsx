import { useState, useEffect } from 'react'
import { HiMenu, HiX } from 'react-icons/hi'

const links = ['Home', 'Experience', 'Projects', 'Skills', 'Contact']

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className="fixed top-0 w-full z-50 transition-all duration-300"
      style={{ background: scrolled ? 'rgba(28,28,28,0.95)' : 'transparent', backdropFilter: scrolled ? 'blur(10px)' : 'none', borderBottom: scrolled ? '1px solid #2B2B2B' : 'none' }}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between relative">
        <a href="#home" className="text-xl" style={{ letterSpacing: '0.05em', fontFamily: 'Georgia, serif' }}>
          <span style={{ color: '#E5E7EB', fontWeight: '800', fontSize: '1.2rem' }}>Full Stack</span>{' '}
          <span style={{ color: '#9CA3AF', fontWeight: '400', fontSize: '1rem', fontStyle: 'italic' }}>Web Developer</span>
        </a>

        {/* Desktop */}
        <ul className="hidden md:flex gap-8 absolute left-1/2 -translate-x-1/2">
          {links.map(l => (
            <li key={l}>
              <a
                href={`#${l.toLowerCase()}`}
                className="text-sm font-medium transition-colors duration-200 hover:text-teal-400"
                style={{ color: '#9CA3AF' }}
                onMouseEnter={e => e.target.style.color = '#FFFFFF'}
                onMouseLeave={e => e.target.style.color = '#9CA3AF'}
              >
                {l}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile toggle */}
        <button className="md:hidden text-2xl" style={{ color: '#FFFFFF' }} onClick={() => setOpen(!open)}>
          {open ? <HiX /> : <HiMenu />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden px-6 pb-4 flex flex-col gap-4" style={{ background: 'rgba(28,28,28,0.98)' }}>
          {links.map(l => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              className="text-sm font-medium py-2"
              style={{ color: '#9CA3AF', borderBottom: '1px solid #2B2B2B' }}
              onClick={() => setOpen(false)}
            >
              {l}
            </a>
          ))}
        </div>
      )}
    </nav>
  )
}
