import { useEffect, useRef, useState } from 'react'
import { AlertCircle, ArrowUpRight, BrainCircuit, CalendarDays, Check, Clock3, Layers3, Mail, MapPin, Rocket, Send } from 'lucide-react'
import useAnim from '../hooks/useAnim'
import SocialLinks from './SocialLinks'

const SERVICE_ID = 'service_wqrifom'
const TEMPLATE_ID = 'template_jfy5rn2'
const PUBLIC_KEY = 'JupSVV8cx3e-E7hOb'

export default function Contact() {
  const formRef = useRef(null)
  const resetTimerRef = useRef(null)
  const [status, setStatus] = useState('idle')

  const headRef = useAnim()
  const formWrapRef = useAnim()

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) clearTimeout(resetTimerRef.current)
    }
  }, [])

  const preloadEmailjs = () => {
    import('@emailjs/browser').catch(() => {})
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (resetTimerRef.current) clearTimeout(resetTimerRef.current)
    setStatus('sending')
    try {
      const { default: emailjs } = await import('@emailjs/browser')
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY)
      setStatus('sent')
      formRef.current.reset()
      resetTimerRef.current = setTimeout(() => setStatus('idle'), 4000)
    } catch {
      setStatus('error')
      resetTimerRef.current = setTimeout(() => setStatus('idle'), 4000)
    }
  }

  return (
    <section id="contact" className="py-24 md:py-32 px-6 md:px-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div ref={headRef} className="anim-block anim-fade-left lg:col-span-5">
          <p className="font-mono-tabular text-[12px] text-[#2DD4BF] mb-2">
            05 / Contact
          </p>
          <h2 className="text-[32px] md:text-[38px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#FFFFFF] mb-4">
            Have a product idea?
          </h2>
          <p className="text-[15px] leading-[1.65] text-[#D1D5DB] mb-8">
            Turn your problem into a focused, scalable software product with practical AI, solid architecture, and clean execution.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-2.5 mb-6">
            {[
              { icon: BrainCircuit, title: 'AI-powered solutions', detail: 'Automate workflows, content, and decisions' },
              { icon: Layers3, title: 'Full-stack products', detail: 'From interface to APIs, database, and cloud' },
              { icon: Rocket, title: 'Built for real users', detail: 'Fast MVPs that are ready to scale' },
            ].map(({ icon: Icon, title, detail }) => (
              <div key={title} className="flex items-start gap-3 rounded-[10px] border px-3.5 py-3" style={{ borderColor: 'var(--border-hairline)', backgroundColor: 'rgba(21, 23, 28, 0.72)' }}>
                <span className="w-8 h-8 shrink-0 rounded-[8px] surface-raised flex items-center justify-center">
                  <Icon size={16} strokeWidth={1.75} className="text-[#2DD4BF]" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-[13px] font-semibold text-[#FFFFFF]">{title}</span>
                  <span className="block text-[12px] leading-snug text-[#9CA3AF] mt-0.5">{detail}</span>
                </span>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event('open-booking'))}
            className="w-full h-12 mb-7 inline-flex items-center justify-between gap-3 px-4 rounded-[10px] text-[14px] font-semibold text-[#101114] bg-[#2DD4BF] hover:bg-[#5EEAD4] active:scale-[0.99] transition-[background-color,transform] duration-150"
          >
            <span className="inline-flex items-center gap-2">
              <CalendarDays size={17} strokeWidth={1.75} aria-hidden="true" />
              <span>Book a free 30-min discovery call</span>
            </span>
            <ArrowUpRight size={17} strokeWidth={1.75} aria-hidden="true" />
          </button>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <a
              href="mailto:jakkawar.rajesh.03@gmail.com"
              className="flex items-center gap-3 text-[14px] text-[#D1D5DB] hover:text-[#2DD4BF] transition-colors duration-150"
            >
              <Mail size={16} strokeWidth={1.75} className="text-[#2DD4BF] shrink-0" aria-hidden="true" />
              <span>jakkawar.rajesh.03@gmail.com</span>
            </a>
            <div className="inline-flex items-center gap-2 font-mono-tabular text-[11px] text-[#9CA3AF]">
              <Clock3 size={14} strokeWidth={1.75} className="text-[#34D399]" aria-hidden="true" />
              <span>Replies within 24 hours</span>
            </div>
          </div>

          <div className="mt-5 flex items-center gap-4">
            <SocialLinks />
            <span className="hidden sm:inline text-[12px] text-[#9CA3AF]">
              Hyderabad, India
              <MapPin size={12} strokeWidth={1.75} className="inline ml-1.5 text-[#2DD4BF]" aria-label="Location" />
            </span>
          </div>
        </div>

        <div ref={formWrapRef} className="anim-block anim-fade-right lg:col-span-7">
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            onFocus={preloadEmailjs}
            onMouseEnter={preloadEmailjs}
            className="surface-card rounded-[18px] p-5 sm:p-7 space-y-5"
          >
            <div className="pb-5 border-b" style={{ borderColor: 'var(--border-hairline)' }}>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono-tabular text-[10px] tracking-[0.16em] text-[#2DD4BF] mb-2">
                    PROJECT BRIEF
                  </p>
                  <h3 className="text-[20px] font-semibold text-[#FFFFFF]">
                    Tell me what you want to build
                  </h3>
                </div>
                <span className="hidden sm:inline-flex h-9 px-3 items-center rounded-full border font-mono-tabular text-[10px] text-[#9CA3AF]" style={{ borderColor: 'var(--border-hairline)' }}>
                  01 / 01
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="block text-[13px] font-medium text-[#D1D5DB] mb-2">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="from_name"
                  placeholder="Your name"
                  autoComplete="name"
                  required
                  className="w-full h-11 px-3.5 rounded-[8px] surface-raised text-[14px] text-[#FFFFFF] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#2DD4BF] transition-[border-color] duration-150"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-[13px] font-medium text-[#D1D5DB] mb-2">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="from_email"
                  placeholder="you@company.com"
                  autoComplete="email"
                  required
                  className="w-full h-11 px-3.5 rounded-[8px] surface-raised text-[14px] text-[#FFFFFF] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#2DD4BF] transition-[border-color] duration-150"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-phone" className="block text-[13px] font-medium text-[#D1D5DB] mb-2">
                Phone
              </label>
              <input
                id="contact-phone"
                type="tel"
                name="phone"
                placeholder="Optional phone number"
                autoComplete="tel"
                className="w-full h-11 px-3.5 rounded-[8px] surface-raised text-[14px] text-[#FFFFFF] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#2DD4BF] transition-[border-color] duration-150"
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-[13px] font-medium text-[#D1D5DB] mb-2">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                name="message"
                placeholder="What problem should the product solve? What does success look like?"
                required
                className="w-full p-3.5 rounded-[8px] surface-raised text-[14px] text-[#FFFFFF] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#2DD4BF] transition-[border-color] duration-150 resize-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <button
                type="submit"
                disabled={status === 'sending'}
                className="h-11 px-6 inline-flex items-center justify-center rounded-[8px] text-[14px] font-semibold text-[#101114] bg-[#2DD4BF] hover:bg-[#5EEAD4] active:scale-[0.98] disabled:opacity-50 transition-[background-color,transform,opacity] duration-150 cursor-pointer"
              >
                <span className="inline-flex items-center gap-2">
                  <Send size={16} strokeWidth={1.75} aria-hidden="true" />
                  {status === 'sending' ? 'Sending...' : 'Send project brief'}
                </span>
              </button>

              {status === 'sent' && (
                <p role="status" className="inline-flex items-center gap-2 text-[13px] text-[#34D399]">
                  <Check size={16} strokeWidth={1.75} aria-hidden="true" />
                  <span>Message sent</span>
                </p>
              )}

              {status === 'error' && (
                <p role="alert" className="inline-flex items-center gap-2 text-[13px] text-[#F87171]">
                  <AlertCircle size={16} strokeWidth={1.75} aria-hidden="true" />
                  <span>Delivery failed, please try again</span>
                </p>
              )}
            </div>
          </form>
        </div>

        {/* Right 3 cols open for resting 3D Full-Stack Workstation */}
        <div className="hidden lg:block lg:col-span-3" aria-hidden="true" />
      </div>
    </section>
  )
}
