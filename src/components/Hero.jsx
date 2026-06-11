import { useEffect, useRef } from 'react'
import Typed from 'typed.js'
import { HiArrowDown } from 'react-icons/hi'
import { FaGithub, FaLinkedin, FaDev } from 'react-icons/fa'

export default function Hero() {
  const typedRef = useRef(null)
  const cursorRef = useRef(null)

  useEffect(() => {
    const typed = new Typed(typedRef.current, {
      strings: ['Senior Software Engineer', 'Frontend Developer', 'Fullstack Developer', 'React & Next.js Expert'],
      typeSpeed: 55,
      backSpeed: 35,
      backDelay: 1800,
      loop: true,
    })
    return () => typed.destroy()
  }, [])

  useEffect(() => {
    const cursor = cursorRef.current
    if (!cursor) return

    const isFinePointer = window.matchMedia('(pointer: fine)').matches
    if (!isFinePointer) {
      cursor.style.display = 'none'
      return
    }

    const move = (e) => {
      cursor.style.left = e.clientX + 'px'
      cursor.style.top = e.clientY + 'px'
    }
    const onOver = (e) => {
      if (e.target.closest('a, button')) cursor.classList.add('cursor-grow')
    }
    const onOut = (e) => {
      if (e.target.closest('a, button')) cursor.classList.remove('cursor-grow')
    }

    document.addEventListener('mousemove', move)
    document.addEventListener('mouseover', onOver)
    document.addEventListener('mouseout', onOut)
    return () => {
      document.removeEventListener('mousemove', move)
      document.removeEventListener('mouseover', onOver)
      document.removeEventListener('mouseout', onOut)
    }
  }, [])

  return (
    <>
      <div ref={cursorRef} className="custom-cursor" aria-hidden="true" />
    <section
      id="home"
      className="min-h-screen flex flex-col md:flex-row relative overflow-hidden"
      style={{ background: '#1C1C1C' }}
    >
      {/* Left — Full height image */}
      <div className="w-full md:w-2/5 md:min-h-screen relative flex-shrink-0" style={{ minHeight: '420px' }}>
        <img
          src="/portfolio_img.png"
          alt="J Rajesh - Senior Full Stack Web Developer from Hyderabad"
          className="w-full h-full object-cover absolute inset-0"
          style={{ minHeight: '420px', objectPosition: 'center top' }}
          onError={e => {
            e.currentTarget.style.display = 'none'
            const fallback = e.currentTarget.parentElement.querySelector('[data-image-fallback]')
            if (fallback) fallback.style.display = 'flex'
          }}
        />
        {/* Fallback */}
        <div
          data-image-fallback
          className="w-full h-full absolute inset-0 hidden items-center justify-center text-8xl font-bold"
          style={{ background: '#2B2B2B', color: '#E5E7EB' }}
        >
          JR
        </div>
        {/* Gradient fade to top */}
        <div
          className="absolute inset-x-0 top-0 h-48"
          style={{ background: 'linear-gradient(to bottom, #1C1C1C 0%, rgba(28,28,28,0.7) 50%, transparent 100%)' }}
        />
        {/* Gradient fade to right */}
        <div
          className="absolute inset-y-0 right-0 w-64 hidden md:block"
          style={{ background: 'linear-gradient(to right, transparent 0%, rgba(28,28,28,0.5) 40%, #1C1C1C 100%)' }}
        />
        {/* Gradient fade to bottom on mobile */}
        <div
          className="absolute inset-x-0 bottom-0 h-24 md:hidden"
          style={{ background: 'linear-gradient(to bottom, transparent, #1C1C1C)' }}
        />
      </div>

      {/* Right — Text content */}
      <div className="w-full md:w-3/5 flex items-center justify-center px-8 md:px-16 py-16 md:pt-32 md:pb-0">
        <div className="max-w-xl w-full">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 animate-on-scroll fade-up is-visible" style={{ color: '#E5E7EB', lineHeight: 1.1 }}>
            J <span style={{ color: '#FFFFFF' }}>Rajesh</span>
          </h1>
          <h2 className="text-lg md:text-xl font-light mb-6 animate-on-scroll fade-up is-visible delay-100" style={{ color: '#9CA3AF', minHeight: '1.75rem' }}>
            <span ref={typedRef} />
          </h2>
          <p className="text-sm md:text-base mb-10 leading-relaxed animate-on-scroll fade-up is-visible delay-200" style={{ color: '#6B7280' }}>
            Building scalable, high-performance web applications with React, Next.js, and modern cloud technologies.
            Passionate about clean code, great UX, and end-to-end delivery.
          </p>

          <div className="flex flex-wrap gap-4 mb-10 animate-on-scroll fade-up is-visible delay-300">
            <a
              href="#projects"
              className="px-7 py-3 rounded-lg font-semibold text-sm transition-all duration-200 hover:scale-105"
              style={{ background: '#FFFFFF', color: '#1C1C1C' }}
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="px-7 py-3 rounded-lg font-semibold text-sm transition-all duration-200 hover:scale-105"
              style={{ border: '1px solid #FFFFFF', color: '#FFFFFF' }}
            >
              Get In Touch
            </a>
          </div>

          <div className="flex gap-5 mb-12 animate-on-scroll fade-up is-visible delay-400">
            <a href="https://github.com/JakkawarRajesh" target="_blank" rel="noreferrer"
              className="text-2xl transition-colors duration-200"
              style={{ color: '#9CA3AF' }}
              onMouseEnter={e => e.currentTarget.style.color = '#FFFFFF'}
              onMouseLeave={e => e.currentTarget.style.color = '#9CA3AF'}
            >
              <FaGithub />
            </a>
            <a href="https://www.linkedin.com/in/j-rajesh-8a4718271/" target="_blank" rel="noreferrer"
              className="text-2xl transition-colors duration-200"
              style={{ color: '#9CA3AF' }}
              onMouseEnter={e => e.currentTarget.style.color = '#FFFFFF'}
              onMouseLeave={e => e.currentTarget.style.color = '#9CA3AF'}
            >
              <FaLinkedin />
            </a>
            <a href="https://dev.to/jakkawar_rajesh_24d6619ea" target="_blank" rel="noreferrer"
              className="text-2xl transition-colors duration-200"
              style={{ color: '#9CA3AF' }}
              onMouseEnter={e => e.currentTarget.style.color = '#FFFFFF'}
              onMouseLeave={e => e.currentTarget.style.color = '#9CA3AF'}
            >
              <FaDev />
            </a>
          </div>

          <a href="#experience" className="inline-flex flex-col items-start gap-2 animate-bounce" style={{ color: '#9CA3AF' }}>
            <span className="text-xs tracking-widest uppercase">Scroll</span>
            <HiArrowDown className="text-lg" />
          </a>
        </div>
      </div>
    </section>
    </>
  )
}
