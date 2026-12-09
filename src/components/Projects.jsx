import { useState } from 'react'
import { ArrowUpRight, CheckCircle2, CreditCard, MapPin, Radio, ShieldCheck, ShoppingBag } from 'lucide-react'
import useAnim from '../hooks/useAnim'
import TiltCard from './TiltCard'

function WindowChrome({ url, badge, badgeColor = '#2DD4BF' }) {
  return (
    <div
      className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b"
      style={{
        backgroundColor: '#14161B',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-[#F87171]/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#FBBF24]/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#34D399]/80" />
        </div>
        <span className="font-mono-tabular text-[12px] text-[#9CA3AF]">{url}</span>
      </div>
      {badge && (
        <span
          className="font-mono-tabular text-[11px] px-2 py-0.5 rounded-full"
          style={{
            backgroundColor: 'rgba(45, 212, 191, 0.12)',
            color: badgeColor,
          }}
        >
          {badge}
        </span>
      )}
    </div>
  )
}

function RhCheckoutPreview() {
  const [step, setStep] = useState('adyen')

  const steps = [
    { id: 'cart', label: 'Cart', icon: ShoppingBag },
    { id: 'shipping', label: 'Delivery', icon: MapPin },
    { id: 'adyen', label: 'Adyen Auth', icon: CreditCard },
  ]

  return (
    <div
      className="rounded-[12px] border overflow-hidden"
      style={{
        backgroundColor: 'var(--bg-page)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <WindowChrome url="checkout.rh.com / graphql" badge="Production Checkout" />

      <div className="p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[12px] font-medium text-[#D1D5DB]">Checkout Flow Step</span>
          <div className="flex flex-wrap gap-1.5">
            {steps.map(({ id, label, icon: Icon }) => {
              const active = step === id
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setStep(id)}
                  className="h-8 px-3 inline-flex items-center gap-1.5 rounded-[7px] text-[12px] font-medium transition-[background-color,color,border-color] duration-150 border cursor-pointer"
                  style={{
                    backgroundColor: active ? 'rgba(45, 212, 191, 0.14)' : 'var(--bg-raised)',
                    borderColor: active ? 'var(--accent)' : 'var(--border-hairline)',
                    color: active ? '#2DD4BF' : 'var(--text-secondary)',
                  }}
                >
                  <Icon size={13} strokeWidth={1.75} aria-hidden="true" />
                  <span>{label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {step === 'cart' && (
          <div className="space-y-2.5 text-[13px]">
            <div className="flex items-center justify-between py-3 px-3.5 rounded-[8px] surface-raised">
              <div>
                <p className="text-[#FFFFFF] font-medium">Cloud Modular Sofa — 4-Piece</p>
                <p className="text-[12px] text-[#9CA3AF] mt-0.5">GraphQL Cart Query · SKU RH-4092</p>
              </div>
              <span className="font-mono-tabular text-[#2DD4BF] font-medium">Qty 1</span>
            </div>
            <div className="flex items-center justify-between text-[#9CA3AF] px-1 text-[12px]">
              <span>Cart Session State</span>
              <span className="font-mono-tabular text-[#34D399]">Synced · Material UI</span>
            </div>
          </div>
        )}

        {step === 'shipping' && (
          <div className="space-y-2.5 text-[13px]">
            <div className="flex items-center justify-between py-3 px-3.5 rounded-[8px] surface-raised">
              <div>
                <p className="text-[#FFFFFF] font-medium">White-Glove Freight Delivery</p>
                <p className="text-[12px] text-[#9CA3AF] mt-0.5">Address Validation & Tax Mutation</p>
              </div>
              <span className="font-mono-tabular text-[#2DD4BF] font-medium">Scheduled</span>
            </div>
            <div className="flex items-center justify-between text-[#9CA3AF] px-1 text-[12px]">
              <span>Carrier Dispatch Window</span>
              <span className="font-mono-tabular text-[#34D399]">5–7 Business Days · Insured</span>
            </div>
          </div>
        )}

        {step === 'adyen' && (
          <div className="space-y-2.5 text-[13px]">
            <div className="flex flex-wrap items-center justify-between gap-2 py-3 px-3.5 rounded-[8px] surface-raised">
              <div className="flex items-center gap-2.5">
                <CreditCard size={16} strokeWidth={1.75} className="text-[#2DD4BF] shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-[#FFFFFF] font-medium">Adyen Drop-in Gateway</p>
                  <p className="text-[12px] text-[#9CA3AF]">Card · Apple Pay · Tokenized Session</p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 font-mono-tabular text-[12px] text-[#34D399]">
                <CheckCircle2 size={14} strokeWidth={1.75} aria-hidden="true" />
                3DS2 Ready
              </span>
            </div>
            <div className="flex items-center justify-between text-[#9CA3AF] px-1 text-[12px]">
              <span>Payment Authorization</span>
              <span className="font-mono-tabular text-[#D1D5DB]">React.js + GraphQL</span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function HuskerScorePreview() {
  const [court, setCourt] = useState(0)
  const courts = [
    { name: 'Court 01', a: 'Husker Singles A', b: 'Visitor Seed 1', s1: '6-4', s2: '4-3', pts: '30-15' },
    { name: 'Court 02', a: 'Husker Doubles B', b: 'Visitor Seed 2', s1: '6-2', s2: '6-5', pts: '40-30' },
  ]
  const current = courts[court]

  return (
    <div
      className="rounded-[12px] border overflow-hidden"
      style={{
        backgroundColor: 'var(--bg-page)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <WindowChrome url="huskertennis.com / live" badge="Socket.io Live" badgeColor="#2DD4BF" />

      <div className="p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 font-mono-tabular text-[12px] text-[#2DD4BF]">
            <Radio size={14} strokeWidth={1.75} aria-hidden="true" />
            Live Match Stream
          </span>
          <div className="flex flex-wrap gap-1.5">
            {courts.map((item, idx) => (
              <button
                key={item.name}
                type="button"
                onClick={() => setCourt(idx)}
                className="h-7 px-2.5 rounded-[6px] font-mono-tabular text-[12px] border transition-[background-color,border-color,color] duration-150 cursor-pointer"
                style={{
                  backgroundColor: court === idx ? 'rgba(45, 212, 191, 0.14)' : 'var(--bg-raised)',
                  borderColor: court === idx ? 'var(--accent)' : 'var(--border-hairline)',
                  color: court === idx ? '#2DD4BF' : 'var(--text-secondary)',
                }}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2 text-[13px]">
          <div className="grid grid-cols-12 items-center py-2.5 px-3 rounded-[8px] surface-raised">
            <span className="col-span-6 text-[#FFFFFF] font-medium truncate">{current.a}</span>
            <span className="col-span-2 font-mono-tabular text-right text-[#D1D5DB]">{current.s1}</span>
            <span className="col-span-2 font-mono-tabular text-right text-[#2DD4BF]">{current.s2}</span>
            <span className="col-span-2 font-mono-tabular text-right text-[#FFFFFF]">{current.pts}</span>
          </div>
          <div className="flex items-center justify-between py-2 px-3 rounded-[8px] border" style={{ borderColor: 'var(--border-hairline)' }}>
            <span className="text-[#D1D5DB]">{current.b}</span>
            <span className="font-mono-tabular text-[12px] text-[#9CA3AF]">Next.js · Redux · MongoDB</span>
          </div>
        </div>
      </div>
    </div>
  )
}

function KingInsurancePreview() {
  const [region, setRegion] = useState('Southeast')
  const regions = [
    { name: 'Southeast', states: 'FL · GA · NC · SC · TN' },
    { name: 'South Central', states: 'TX · LA · AL · AR' },
    { name: 'Mid-Atlantic', states: 'VA · MD · PA · NJ' },
  ]
  const current = regions.find((r) => r.name === region)

  return (
    <div
      className="rounded-[12px] border overflow-hidden"
      style={{
        backgroundColor: 'var(--bg-page)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <WindowChrome url="kingins.com / coverage" badge="18 U.S. States" badgeColor="#2DD4BF" />

      <div className="p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono-tabular text-[12px] text-[#D1D5DB]">
            <ShieldCheck size={14} strokeWidth={1.75} className="text-[#2DD4BF]" aria-hidden="true" />
            Regional Directory
          </span>
          <div className="flex flex-wrap gap-1.5">
            {regions.map((item) => (
              <button
                key={item.name}
                type="button"
                onClick={() => setRegion(item.name)}
                className="h-7 px-2.5 rounded-[6px] text-[12px] border transition-[background-color,border-color,color] duration-150 cursor-pointer"
                style={{
                  backgroundColor: region === item.name ? 'rgba(45, 212, 191, 0.14)' : 'var(--bg-raised)',
                  borderColor: region === item.name ? 'var(--accent)' : 'var(--border-hairline)',
                  color: region === item.name ? '#2DD4BF' : 'var(--text-secondary)',
                }}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2 text-[13px]">
          <div className="flex flex-wrap items-center justify-between gap-2 py-2.5 px-3 rounded-[8px] surface-raised">
            <span className="text-[#FFFFFF] font-medium">Licensed States</span>
            <span className="font-mono-tabular text-[#2DD4BF]">{current.states}</span>
          </div>
          <div className="flex items-center justify-between py-2 px-3 rounded-[8px] border" style={{ borderColor: 'var(--border-hairline)' }}>
            <span className="text-[#D1D5DB]">Responsive Agency UI</span>
            <span className="font-mono-tabular text-[12px] text-[#9CA3AF]">React.js · CSS3</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  const headRef = useAnim()
  const leadRef = useAnim()
  const pairRef = useAnim()

  return (
    <section id="projects" className="py-24 md:py-32 px-6 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div ref={headRef} className="anim-block anim-fade-up max-w-2xl mb-12">
          <p className="font-mono-tabular text-[12px] text-[#2DD4BF] mb-2">
            03 / Featured Work
          </p>
          <h2 className="text-[32px] md:text-[38px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#FFFFFF] mb-3">
            Featured Projects
          </h2>
          <p className="text-[15px] leading-[1.6] text-[#D1D5DB]">
            Interactive production module previews representing shipped platforms across luxury e-commerce, live sports telemetry, and insurance
          </p>
        </div>

        <div className="space-y-6">
          {/* Featured Lead Card */}
          <div ref={leadRef} className="anim-block anim-fade-up">
            <TiltCard intensity={3} scale={1.006} className="surface-card rounded-[16px] p-6">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-5">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono-tabular text-[12px] px-2.5 py-0.5 rounded-full bg-[#2DD4BF]/15 text-[#2DD4BF] font-medium">
                      01 · E-Commerce
                    </span>
                    <a
                      href="https://rh.com"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#FFFFFF] hover:text-[#2DD4BF] transition-colors duration-150"
                    >
                      <span>Visit rh.com</span>
                      <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
                    </a>
                  </div>
                  <h3 className="text-[24px] font-semibold text-[#FFFFFF] mb-2">
                    RH.com
                  </h3>
                  <p className="text-[14px] leading-[1.6] text-[#D1D5DB] mb-5">
                    Luxury e-commerce platform with end-to-end checkout flow architecture and Adyen payment gateway integration over GraphQL and Material UI.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {['React.js', 'GraphQL', 'Material UI', 'Adyen'].map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-tabular text-[12px] px-2.5 py-1 rounded-[6px] surface-raised text-[#D1D5DB]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <RhCheckoutPreview />
                </div>
              </div>
            </TiltCard>
          </div>

          {/* Secondary Two-Column Cards */}
          <div ref={pairRef} className="anim-block anim-fade-up anim-delay-1 grid grid-cols-1 md:grid-cols-2 gap-6">
            <TiltCard intensity={4} scale={1.01} className="surface-card rounded-[16px] p-6 flex flex-col justify-between gap-5">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-mono-tabular text-[12px] px-2.5 py-0.5 rounded-full bg-[#2DD4BF]/15 text-[#2DD4BF] font-medium">
                    02 · Sports Tech
                  </span>
                  <a
                    href="https://huskertennis.com"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#FFFFFF] hover:text-[#2DD4BF] transition-colors duration-150"
                  >
                    <span>Visit site</span>
                    <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
                  </a>
                </div>
                <h3 className="text-[21px] font-semibold text-[#FFFFFF] mb-2">
                  Huskertennis.com
                </h3>
                <p className="text-[14px] leading-[1.6] text-[#D1D5DB] mb-4">
                  Real-time tennis management platform with live match scoring, player tracking, and Socket.io updates powered by Next.js, Express, and MongoDB.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {['Next.js', 'Redux', 'Socket.io', 'MongoDB'].map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-tabular text-[12px] px-2.5 py-1 rounded-[6px] surface-raised text-[#D1D5DB]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <HuskerScorePreview />
            </TiltCard>

            <TiltCard intensity={4} scale={1.01} className="surface-card rounded-[16px] p-6 flex flex-col justify-between gap-5">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-mono-tabular text-[12px] px-2.5 py-0.5 rounded-full bg-[#2DD4BF]/15 text-[#2DD4BF] font-medium">
                    03 · Insurance
                  </span>
                  <a
                    href="https://www.kingins.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#FFFFFF] hover:text-[#2DD4BF] transition-colors duration-150"
                  >
                    <span>Visit site</span>
                    <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
                  </a>
                </div>
                <h3 className="text-[21px] font-semibold text-[#FFFFFF] mb-2">
                  King Insurance
                </h3>
                <p className="text-[14px] leading-[1.6] text-[#D1D5DB] mb-4">
                  Insurance agency platform serving clients across 18 U.S. states with responsive interface architecture and fast performance.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {['React.js', 'JavaScript', 'HTML5', 'CSS3'].map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-tabular text-[12px] px-2.5 py-1 rounded-[6px] surface-raised text-[#D1D5DB]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <KingInsurancePreview />
            </TiltCard>
          </div>
        </div>
      </div>
    </section>
  )
}
