import { useEffect } from 'react'
import Lenis from 'lenis'
import './index.css'
import Scene3D from './components/Scene3D'
import ScrollProgress from './components/ScrollProgress'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'
import BookingModal from './components/BookingModal'

export default function App() {
  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const finePointerQuery = window.matchMedia('(pointer: fine)')
    let frame = 0

    const onPointerMove = (event) => {
      if (motionQuery.matches || !finePointerQuery.matches) return
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        document.documentElement.style.setProperty('--cursor-x', `${event.clientX}px`)
        document.documentElement.style.setProperty('--cursor-y', `${event.clientY}px`)
      })
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    if (motionQuery.matches) {
      return () => window.removeEventListener('pointermove', onPointerMove)
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    const onBookingOpened = () => lenis.stop()
    const onBookingClosed = () => lenis.start()
    window.addEventListener('booking-opened', onBookingOpened)
    window.addEventListener('booking-closed', onBookingClosed)

    let rafId = 0
    const raf = (time) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    const onAnchorClick = (e) => {
      const anchor = e.target.closest('a[href^="#"]')
      if (!anchor) return
      const href = anchor.getAttribute('href')
      if (!href || href === '#') return
      const target = document.querySelector(href)
      if (!target) return
      e.preventDefault()
      lenis.scrollTo(target, { offset: 0 })
    }

    document.addEventListener('click', onAnchorClick)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onPointerMove)
      cancelAnimationFrame(rafId)
      document.removeEventListener('click', onAnchorClick)
      window.removeEventListener('booking-opened', onBookingOpened)
      window.removeEventListener('booking-closed', onBookingClosed)
      lenis.destroy()
    }
  }, [])

  return (
    <>
      <a
        href="#main-content"
        className="skip-link sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:px-4 focus:py-2 focus:rounded-[8px] focus:bg-[#2DD4BF] focus:text-[#101114] focus:text-[13px] focus:font-semibold"
      >
        Skip to main content
      </a>
      <div className="cursor-aura" aria-hidden="true" />
      <div className="cursor-precision" aria-hidden="true" />
      <Scene3D />
      <ScrollProgress />
      <Navbar />
      <main id="main-content" className="relative z-10">
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <BookingModal />
    </>
  )
}
