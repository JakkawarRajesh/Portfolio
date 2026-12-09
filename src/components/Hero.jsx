import { useEffect, useState } from 'react'
import { ArrowDown, ArrowDownRight } from 'lucide-react'
import SocialLinks from './SocialLinks'

const ROLES = [
  'Senior Software Engineer',
  'Full Stack Web Developer',
  'React & Next.js Specialist',
  'Node.js & Cloud Architect',
]

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length)
    }, 2800)
    return () => clearInterval(timer)
  }, [])

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col md:flex-row md:items-center overflow-hidden pt-16 md:pt-20 pb-16"
    >
      {/* Seamless atmospheric left-edge portrait (zero card/border) */}
      <div
        aria-hidden="true"
        className="relative w-full h-[320px] sm:h-[380px] md:absolute md:inset-y-0 md:left-0 md:w-[36%] md:h-full pointer-events-none select-none shrink-0"
      >
        <picture>
          <source srcSet="/portfolio_img.webp" type="image/webp" />
          <img
            src="/portfolio_img.png"
            alt="J Rajesh — Senior Full Stack Web Developer from Hyderabad"
            width="960"
            height="885"
            className="w-full h-full object-cover object-top opacity-85"
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
        </picture>
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: [
              'linear-gradient(to bottom, #101114 0%, rgba(16, 17, 20, 0.55) 14%, transparent 28%, transparent 72%, rgba(16, 17, 20, 0.85) 88%, #101114 100%)',
              'linear-gradient(to right, rgba(16, 17, 20, 0.5) 0%, transparent 15%, transparent 65%, rgba(16, 17, 20, 0.8) 84%, #101114 100%)',
            ].join(', '),
          }}
        />
      </div>

      {/* Minimal Awwwards-style copy column occupying center-left (< 50% viewport width) so the right 3D scene never collides */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 md:px-8 pt-6 md:pt-0 bg-gradient-to-b from-[#101114]/92 via-[#101114]/88 to-transparent md:bg-none">
        <div className="md:ml-[23%] lg:ml-[21%] max-w-[390px]">
          <h1 className="text-[46px] sm:text-[56px] md:text-[64px] font-semibold leading-[1.02] tracking-[-0.03em] text-[#FFFFFF]">
            J <span style={{ color: 'var(--accent)' }}>Rajesh</span>
          </h1>

          <div className="mt-2.5 h-8 flex items-center">
            <p
              key={ROLES[roleIndex]}
              className="role-enter text-[18px] sm:text-[21px] font-medium text-[#D1D5DB]"
            >
              {ROLES[roleIndex]}
            </p>
          </div>

          <p className="text-[15px] sm:text-[16px] leading-[1.65] text-[#D1D5DB] mt-4 mb-8">
            Architecting scalable React, Next.js, and Node.js systems for commerce and real-time web applications at{' '}
            <span className="text-[#FFFFFF] font-medium">Brewcode Technologies</span>.
          </p>

          <div className="grid grid-cols-3 gap-2 mb-7 max-w-[390px]" aria-label="Career highlights">
            {[
              ['03+', 'Years shipping'],
              ['05+', 'Platforms built'],
              ['18', 'States covered'],
            ].map(([value, label]) => (
              <div
                key={label}
                className="rounded-[9px] border px-3 py-2.5"
                style={{
                  borderColor: 'var(--border-hairline)',
                  backgroundColor: 'rgba(16, 17, 20, 0.68)',
                }}
              >
                <p className="text-[18px] font-semibold leading-none text-[#FFFFFF]">{value}</p>
                <p className="mt-1.5 text-[10px] leading-tight text-[#9CA3AF]">{label}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 mb-7">
            <a
              href="#projects"
              className="h-11 px-6 inline-flex items-center gap-2 rounded-[8px] text-[14px] font-semibold text-[#101114] bg-[#FFFFFF] hover:bg-[#2DD4BF] active:scale-[0.98] transition-[background-color,transform] duration-150"
            >
              <span>View my work</span>
              <ArrowDownRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t" style={{ borderColor: 'var(--border-hairline)' }}>
            <SocialLinks />
            <a
              href="#experience"
              className="inline-flex items-center gap-2 font-mono-tabular text-[12px] text-[#9CA3AF] hover:text-[#2DD4BF] transition-colors duration-150"
            >
              <ArrowDown size={14} strokeWidth={1.5} className="text-[#2DD4BF]" aria-hidden="true" />
              <span>Scroll pipeline</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
