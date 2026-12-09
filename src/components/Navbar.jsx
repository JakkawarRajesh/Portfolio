import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'

const links = [
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 24
      setScrolled((prev) => (prev === next ? prev : next))
    }
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  return (
    <header
      className="fixed top-0 inset-x-0 z-50 transition-[background-color,border-color,box-shadow] duration-200"
      style={{
        backgroundColor: scrolled ? 'rgba(16, 17, 20, 0.96)' : 'transparent',
        borderBottom: scrolled
          ? '1px solid rgba(255, 255, 255, 0.1)'
          : '1px solid transparent',
        boxShadow: scrolled ? '0 10px 30px -15px rgba(0, 0, 0, 0.65)' : 'none',
      }}
    >
      <nav
        aria-label="Primary navigation"
        className="max-w-6xl mx-auto h-16 px-6 md:px-8 flex items-center justify-between"
      >
        <a
          href="#home"
          className="group inline-flex items-center gap-3 text-[#FFFFFF] py-1"
        >
          <span
            aria-hidden="true"
            className="relative w-9 h-9 rounded-full border flex items-center justify-center font-mono-tabular text-[11px] font-semibold transition-[border-color,transform] duration-200 group-hover:rotate-6"
            style={{
              borderColor: 'rgba(45, 212, 191, 0.58)',
              color: 'var(--accent)',
              backgroundColor: 'rgba(45, 212, 191, 0.08)',
            }}
          >
            JR
            <span
              className="absolute -right-0.5 -bottom-0.5 w-2 h-2 rounded-full border-2"
              style={{
                backgroundColor: 'var(--accent)',
                borderColor: 'var(--bg-page)',
                boxShadow: '0 0 10px rgba(45, 212, 191, 0.7)',
              }}
            />
          </span>
          <span className="hidden sm:block">
            <span className="block text-[13px] font-semibold tracking-[-0.01em] group-hover:text-[#2DD4BF] transition-colors duration-150">
              J Rajesh
            </span>
            <span className="block font-mono-tabular text-[9px] tracking-[0.12em] text-[#9CA3AF] mt-0.5">
              HYD / INDIA
            </span>
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-8">
          {links.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-[14px] font-normal text-[#D1D5DB] hover:text-[#2DD4BF] transition-colors duration-150 py-1"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event('open-booking'))}
            className="h-10 px-4 inline-flex items-center justify-center gap-2 rounded-[8px] text-[13px] font-semibold text-[#101114] bg-[#2DD4BF] hover:bg-[#5EEAD4] active:scale-[0.98] transition-[background-color,transform] duration-150"
            aria-label="Schedule a project discovery call"
          >
            <span>Book a call</span>
          </button>
        </div>

        <button
          type="button"
          className="md:hidden relative w-10 h-10 inline-flex items-center justify-center rounded-full text-[#FFFFFF] border cursor-pointer"
          style={{
            borderColor: open ? 'rgba(45, 212, 191, 0.68)' : 'rgba(255, 255, 255, 0.11)',
            backgroundColor: 'rgba(16, 17, 20, 0.82)',
          }}
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
        </button>
      </nav>

      {open && (
        <div
          className="md:hidden px-6 pb-5 pt-2 flex flex-col gap-1 border-b"
          style={{
            backgroundColor: 'rgba(16, 17, 20, 0.98)',
            borderColor: 'rgba(255, 255, 255, 0.1)',
          }}
        >
          {links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="h-10 px-2 flex items-center text-[15px] text-[#D1D5DB] hover:text-[#2DD4BF] rounded-[8px] transition-colors duration-150"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setOpen(false)
              window.dispatchEvent(new Event('open-booking'))
            }}
            className="mt-2 h-10 px-4 inline-flex items-center justify-center rounded-[8px] text-[14px] font-semibold text-[#101114] bg-[#FFFFFF] hover:bg-[#2DD4BF] transition-colors duration-150"
          >
            Schedule a 30-min call
          </button>
        </div>
      )}
    </header>
  )
}
