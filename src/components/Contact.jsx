import { useState, useRef, useEffect } from 'react'
import emailjs from '@emailjs/browser'
import { HiMail, HiLocationMarker, HiPhone } from 'react-icons/hi'
import { FaGithub, FaLinkedin, FaDev } from 'react-icons/fa'

const SERVICE_ID = 'service_wqrifom'
const TEMPLATE_ID = 'template_jfy5rn2'
const PUBLIC_KEY = 'JupSVV8cx3e-E7hOb'

function useAnim() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ob = new IntersectionObserver(function(entries) {
      if (entries[0].isIntersecting) {
        el.classList.add('is-visible')
        ob.disconnect()
      }
    }, { threshold: 0.15 })
    ob.observe(el)
    return function() { ob.disconnect() }
  }, [])
  return ref
}

export default function Contact() {
  const formRef = useRef()
  const [status, setStatus] = useState('idle')
  const [focused, setFocused] = useState('')

  const headRef = useAnim()
  const leftRef = useAnim()
  const rightRef = useAnim()

  const handleSubmit = (e) => {
    e.preventDefault()
    setStatus('sending')
    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY)
      .then(() => {
        setStatus('sent')
        formRef.current.reset()
        setTimeout(() => setStatus('idle'), 4000)
      })
      .catch(() => {
        setStatus('error')
        setTimeout(() => setStatus('idle'), 4000)
      })
  }

  const inputStyle = (field) => ({
    background: 'transparent',
    borderBottom: focused === field ? '1px solid #E5E7EB' : '1px solid #374151',
    borderTop: 'none', borderLeft: 'none', borderRight: 'none',
    color: '#E5E7EB', padding: '10px 0', width: '100%',
    outline: 'none', fontSize: '14px', transition: 'border-color 0.2s',
  })

  const btnLabel = {
    idle: 'Send Message', sending: 'Sending...',
    sent: '✓ Message Sent!', error: '✗ Failed, try again',
  }

  return (
    <section id="contact" className="py-24 px-6" style={{ background: '#1C1C1C' }}>
      <div className="max-w-5xl mx-auto">

        <div ref={headRef} className="animate-on-scroll fade-up mb-16">
          <p className="text-sm tracking-widest uppercase mb-3" style={{ color: '#6B7280' }}>Contact</p>
          <h2 className="text-4xl md:text-5xl font-bold" style={{ color: '#E5E7EB' }}>Let's Work Together</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">

          <div ref={leftRef} className="animate-on-scroll fade-left">
            <p className="text-base leading-relaxed mb-10" style={{ color: '#6B7280' }}>
              I'm currently open to new opportunities. Whether it's a full-time role, freelance project, or just a chat — feel free to reach out.
            </p>
            <div className="space-y-6 mb-10">
              <div className="flex items-center gap-3">
                <HiMail style={{ color: '#9CA3AF', fontSize: '1.1rem' }} />
                <span className="text-sm" style={{ color: '#9CA3AF' }}>jakkawar.rajesh.03@gmail.com</span>
              </div>
              <div className="flex items-center gap-3">
                <HiLocationMarker style={{ color: '#9CA3AF', fontSize: '1.1rem' }} />
                <span className="text-sm" style={{ color: '#9CA3AF' }}>Hyderabad, India</span>
              </div>
              {/* <div className="flex items-center gap-3">
                <HiPhone style={{ color: '#9CA3AF', fontSize: '1.1rem' }} />
                <span className="text-sm" style={{ color: '#9CA3AF' }}>+91 YOUR_NUMBER</span>
              </div> */}
            </div>
            <div className="flex gap-5">
              <a href="https://github.com/JakkawarRajesh" target="_blank" rel="noreferrer"
                className="text-xl transition-colors duration-200" style={{ color: '#6B7280' }}
                onMouseEnter={e => e.currentTarget.style.color = '#E5E7EB'}
                onMouseLeave={e => e.currentTarget.style.color = '#6B7280'}>
                <FaGithub />
              </a>
              <a href="https://www.linkedin.com/in/j-rajesh-8a4718271/" target="_blank" rel="noreferrer"
                className="text-xl transition-colors duration-200" style={{ color: '#6B7280' }}
                onMouseEnter={e => e.currentTarget.style.color = '#E5E7EB'}
                onMouseLeave={e => e.currentTarget.style.color = '#6B7280'}>
                <FaLinkedin />
              </a>
              <a href="https://dev.to/jakkawar_rajesh_24d6619ea" target="_blank" rel="noreferrer"
                className="text-xl transition-colors duration-200" style={{ color: '#6B7280' }}
                onMouseEnter={e => e.currentTarget.style.color = '#E5E7EB'}
                onMouseLeave={e => e.currentTarget.style.color = '#6B7280'}>
                <FaDev />
              </a>
            </div>
          </div>

          <div ref={rightRef} className="animate-on-scroll fade-right">
            <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-8">
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <label className="text-xs tracking-widest uppercase block mb-2" style={{ color: '#6B7280' }}>Name</label>
                  <input type="text" name="from_name" placeholder="Your name" required
                    onFocus={() => setFocused('name')} onBlur={() => setFocused('')}
                    style={inputStyle('name')} />
                </div>
                <div>
                  <label className="text-xs tracking-widest uppercase block mb-2" style={{ color: '#6B7280' }}>Email</label>
                  <input type="email" name="from_email" placeholder="Your email" required
                    onFocus={() => setFocused('email')} onBlur={() => setFocused('')}
                    style={inputStyle('email')} />
                </div>
              </div>
              <div>
                <label className="text-xs tracking-widest uppercase block mb-2" style={{ color: '#6B7280' }}>Phone</label>
                <input type="tel" name="phone" placeholder="Your phone number"
                  onFocus={() => setFocused('phone')} onBlur={() => setFocused('')}
                  style={inputStyle('phone')} />
              </div>
              <div>
                <label className="text-xs tracking-widest uppercase block mb-2" style={{ color: '#6B7280' }}>Message</label>
                <textarea rows={5} name="message" placeholder="Tell me about your project..." required
                  onFocus={() => setFocused('message')} onBlur={() => setFocused('')}
                  style={{ ...inputStyle('message'), resize: 'none' }} />
              </div>
              <button type="submit" disabled={status === 'sending'}
                className="self-start px-8 py-3 text-sm font-semibold rounded-lg transition-all duration-200 hover:opacity-80 disabled:opacity-50"
                style={{ background: '#E5E7EB', color: '#1C1C1C' }}>
                {btnLabel[status]}
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  )
}
