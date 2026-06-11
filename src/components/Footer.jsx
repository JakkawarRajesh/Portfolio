import useAnim from '../hooks/useAnim'

export default function Footer() {
  const ref = useAnim()
  return (
    <footer ref={ref} className="animate-on-scroll fade-up py-12 px-6 text-center"
      style={{ background: '#1C1C1C', borderTop: '1px solid #2B2B2B' }}>
      <p className="text-sm mb-2 inline-flex items-baseline gap-2 flex-wrap justify-center" style={{ color: '#6B7280' }}>
        <span>Designed &amp; Built by</span>
        <span className="signature-wrap" aria-label="J Rajesh">
          <span className="signature-text">J Rajesh</span>
          <svg
            className="signature-flourish"
            viewBox="0 0 260 40"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {/* Hand-drawn upward stroke — subtle wobble for organic feel */}
            <path
              className="signature-stroke"
              d="M 4 30
                 C 14 31, 28 28, 50 26
                 S 100 19, 130 16
                 S 185 10, 215 8
                 C 225 7, 232 7, 238 7"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Final pen-tap dot */}
            <circle className="signature-dot" cx="248" cy="6.5" r="1.8" fill="#FFFFFF" />
          </svg>
        </span>
        <span className="ml-1">· © {new Date().getFullYear()}</span>
      </p>
      <p className="text-xs mt-1" style={{ color: '#4B5563' }}>
        Built with React, Tailwind CSS &amp; AI assistance
      </p>
    </footer>
  )
}
