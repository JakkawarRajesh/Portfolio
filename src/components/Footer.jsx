import { ArrowUp } from 'lucide-react'
import useAnim from '../hooks/useAnim'

export default function Footer() {
  const ref = useAnim()

  return (
    <footer
      ref={ref}
      className="anim-block anim-fade-up relative z-10 py-12 px-6 md:px-8 border-t text-center"
      style={{
        backgroundColor: 'rgba(16, 17, 20, 0.95)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <div className="max-w-6xl mx-auto flex flex-col items-center gap-3">
        <p className="text-[14px] inline-flex items-baseline gap-2 flex-wrap justify-center text-[#9CA3AF]">
          <span>Designed &amp; Built by</span>
          <span className="signature-wrap" aria-label="J Rajesh">
            <span className="signature-text">J Rajesh</span>
            <span className="signature-pen" aria-hidden="true" />
            <svg
              className="signature-flourish"
              viewBox="0 0 260 40"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                className="signature-stroke"
                d="M 4 30
                   C 14 31, 28 28, 50 26
                   S 100 19, 130 16
                   S 185 10, 215 8
                   C 225 7, 232 7, 238 7"
                fill="none"
                stroke="#2DD4BF"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle className="signature-dot" cx="248" cy="6.5" r="2" fill="#2DD4BF" />
            </svg>
          </span>
          <span className="tabular-nums">· © {new Date().getFullYear()}</span>
        </p>

        <div className="flex flex-wrap items-center justify-center gap-5 text-[12px] text-[#9CA3AF] mt-1">
          <span>React · Three.js · Tailwind CSS</span>
          <a
            href="/llms.txt"
            className="text-[#D1D5DB] hover:text-[#2DD4BF] transition-colors duration-150"
          >
            llms.txt
          </a>
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 text-[#D1D5DB] hover:text-[#2DD4BF] transition-colors duration-150"
          >
            <span>Back to top</span>
            <ArrowUp size={14} strokeWidth={1.75} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
