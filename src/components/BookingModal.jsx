import { useEffect, useMemo, useRef, useState } from 'react'
import { CalendarDays, Check, ChevronLeft, ChevronRight, Clock3, X } from 'lucide-react'

const SERVICE_ID = 'service_wqrifom'
const TEMPLATE_ID = 'template_jfy5rn2'
const PUBLIC_KEY = 'JupSVV8cx3e-E7hOb'

export default function BookingModal() {
  const [open, setOpen] = useState(false)
  const [status, setStatus] = useState('idle')
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedTime, setSelectedTime] = useState('')
  const [dateOffset, setDateOffset] = useState(0)
  const formRef = useRef(null)

  const availableDates = useMemo(() => {
    const dates = []
    let cursor = new Date()
    cursor.setHours(12, 0, 0, 0)
    cursor.setDate(cursor.getDate() + 1)

    while (dates.length < 14) {
      if (cursor.getDay() !== 0 && cursor.getDay() !== 6) {
        dates.push({
          value: cursor.toISOString().slice(0, 10),
          weekday: cursor.toLocaleDateString('en-US', { weekday: 'short' }),
          day: cursor.toLocaleDateString('en-US', { day: '2-digit' }),
          month: cursor.toLocaleDateString('en-US', { month: 'short' }),
          full: cursor.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }),
        })
      }
      cursor.setDate(cursor.getDate() + 1)
    }
    return dates
  }, [])

  const timeSlots = [
    '09:30 AM',
    '10:30 AM',
    '11:30 AM',
    '02:00 PM',
    '03:30 PM',
    '05:00 PM',
  ]

  useEffect(() => {
    if (availableDates.length && !selectedDate) {
      setSelectedDate(availableDates[0].value)
    }
  }, [availableDates, selectedDate])

  useEffect(() => {
    const show = () => {
      setStatus('idle')
      setSelectedTime('')
      setOpen(true)
    }
    window.addEventListener('open-booking', show)
    return () => window.removeEventListener('open-booking', show)
  }, [])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.body.style.overflow = 'hidden'
    window.dispatchEvent(new Event('booking-opened'))
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.dispatchEvent(new Event('booking-closed'))
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  if (!open) return null

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!selectedDate || !selectedTime) {
      setStatus('selection')
      return
    }
    const dateDetails = availableDates.find((date) => date.value === selectedDate)
    const message = formRef.current.elements.message
    const originalMessage = message.value
    message.value = `Preferred call: ${dateDetails.full} at ${selectedTime} (Asia/Kolkata)\n\nProject details:\n${originalMessage}`
    setStatus('sending')
    try {
      const { default: emailjs } = await import('@emailjs/browser')
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY)
      setStatus('sent')
      formRef.current.reset()
    } catch {
      message.value = originalMessage
      setStatus('error')
    }
  }

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center overflow-y-auto overscroll-contain px-4 py-4 sm:py-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-title"
    >
      <button
        type="button"
        aria-label="Close booking dialog"
        className="absolute inset-0 bg-[#08090B]/78 backdrop-blur-sm"
        onClick={() => setOpen(false)}
      />
      <div
        data-lenis-prevent
        className="relative my-auto w-full max-w-[620px] max-h-[calc(100dvh-32px)] overflow-y-auto overscroll-contain surface-card rounded-[18px] shadow-2xl"
        style={{ WebkitOverflowScrolling: 'touch', touchAction: 'pan-y' }}
      >
        {status === 'sent' ? (
          <div className="p-8 sm:p-10 text-center">
            <span className="mx-auto mb-5 w-14 h-14 rounded-full flex items-center justify-center bg-[#34D399]/12 border border-[#34D399]/30">
              <Check size={24} strokeWidth={2} className="text-[#34D399]" aria-hidden="true" />
            </span>
            <p className="font-mono-tabular text-[11px] text-[#34D399] mb-2">REQUEST RECEIVED</p>
            <h2 id="booking-title" className="text-[26px] font-semibold text-[#FFFFFF]">You&apos;re on my calendar list</h2>
            <p className="text-[14px] leading-[1.65] text-[#D1D5DB] mt-3 mb-7">
              {selectedDate && selectedTime
                ? `${availableDates.find((date) => date.value === selectedDate)?.full} at ${selectedTime} · Asia/Kolkata`
                : 'Your preferred time has been sent. I’ll confirm the meeting by email shortly.'}
            </p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="h-11 px-6 rounded-[8px] bg-[#FFFFFF] text-[#101114] text-[14px] font-semibold hover:bg-[#2DD4BF] transition-colors"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-start justify-between gap-4 px-6 py-5 border-b" style={{ borderColor: 'var(--border-hairline)' }}>
              <div>
                <p className="inline-flex items-center gap-2 font-mono-tabular text-[10px] text-[#2DD4BF] mb-2">
                  <CalendarDays size={14} strokeWidth={1.75} aria-hidden="true" />
                  30-MINUTE DISCOVERY CALL
                </p>
                <h2 id="booking-title" className="text-[22px] font-semibold text-[#FFFFFF]">Plan your project with me</h2>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="w-9 h-9 shrink-0 inline-flex items-center justify-center rounded-[8px] surface-raised text-[#D1D5DB] hover:text-[#2DD4BF]"
                aria-label="Close"
              >
                <X size={17} strokeWidth={1.75} />
              </button>
            </div>

            <form ref={formRef} onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="booking-name" className="block text-[12px] font-medium text-[#D1D5DB] mb-2">Name</label>
                  <input id="booking-name" name="from_name" required autoComplete="name" placeholder="Your name" className="w-full h-11 px-3.5 rounded-[8px] surface-raised text-[14px] text-[#FFFFFF] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#2DD4BF]" />
                </div>
                <div>
                  <label htmlFor="booking-email" className="block text-[12px] font-medium text-[#D1D5DB] mb-2">Email</label>
                  <input id="booking-email" name="from_email" type="email" required autoComplete="email" placeholder="you@company.com" className="w-full h-11 px-3.5 rounded-[8px] surface-raised text-[14px] text-[#FFFFFF] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#2DD4BF]" />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between gap-3 mb-2.5">
                  <p className="text-[12px] font-medium text-[#D1D5DB]">Choose a date</p>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      aria-label="Previous available dates"
                      disabled={dateOffset === 0}
                      onClick={() => setDateOffset((value) => Math.max(0, value - 5))}
                      className="w-8 h-8 inline-flex items-center justify-center rounded-[7px] surface-raised text-[#D1D5DB] disabled:opacity-30"
                    >
                      <ChevronLeft size={15} strokeWidth={1.75} />
                    </button>
                    <button
                      type="button"
                      aria-label="Next available dates"
                      disabled={dateOffset >= availableDates.length - 5}
                      onClick={() => setDateOffset((value) => Math.min(availableDates.length - 5, value + 5))}
                      className="w-8 h-8 inline-flex items-center justify-center rounded-[7px] surface-raised text-[#D1D5DB] disabled:opacity-30"
                    >
                      <ChevronRight size={15} strokeWidth={1.75} />
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-5 gap-2">
                  {availableDates.slice(dateOffset, dateOffset + 5).map((date) => {
                    const active = selectedDate === date.value
                    return (
                      <button
                        key={date.value}
                        type="button"
                        onClick={() => {
                          setSelectedDate(date.value)
                          setSelectedTime('')
                        }}
                        className="h-[68px] rounded-[9px] border flex flex-col items-center justify-center transition-[border-color,background-color] duration-150"
                        style={{
                          borderColor: active ? 'var(--accent)' : 'var(--border-hairline)',
                          backgroundColor: active ? 'rgba(45, 212, 191, 0.12)' : 'var(--bg-raised)',
                        }}
                        aria-pressed={active}
                      >
                        <span className="font-mono-tabular text-[9px] tracking-[0.08em]" style={{ color: active ? 'var(--accent)' : 'var(--text-muted)' }}>
                          {date.weekday}
                        </span>
                        <span className="text-[17px] font-semibold leading-tight mt-1 text-[#FFFFFF]">{date.day}</span>
                        <span className="text-[9px] mt-0.5 text-[#9CA3AF]">{date.month}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              <div>
                <p className="text-[12px] font-medium text-[#D1D5DB] mb-2.5">Choose an available time</p>
                <div className="grid grid-cols-3 gap-2">
                  {timeSlots.map((time) => {
                    const active = selectedTime === time
                    return (
                      <button
                        key={time}
                        type="button"
                        onClick={() => setSelectedTime(time)}
                        className="h-10 rounded-[8px] border font-mono-tabular text-[11px] transition-[border-color,background-color,color] duration-150"
                        style={{
                          borderColor: active ? 'var(--accent)' : 'var(--border-hairline)',
                          backgroundColor: active ? 'rgba(45, 212, 191, 0.12)' : 'var(--bg-raised)',
                          color: active ? 'var(--accent)' : 'var(--text-secondary)',
                        }}
                        aria-pressed={active}
                      >
                        {time}
                      </button>
                    )
                  })}
                </div>
                <p className="mt-2 font-mono-tabular text-[9px] text-[#9CA3AF]">ASIA/KOLKATA · 30 MINUTES</p>
              </div>

              <div>
                <label htmlFor="booking-message" className="block text-[12px] font-medium text-[#D1D5DB] mb-2">What would you like to discuss?</label>
                <textarea id="booking-message" name="message" required rows={4} placeholder="Briefly describe the product, problem, or idea" className="w-full p-3.5 rounded-[8px] surface-raised text-[14px] text-[#FFFFFF] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#2DD4BF] resize-none" />
              </div>
              <div className="flex items-center gap-2 text-[11px] text-[#9CA3AF]">
                <Clock3 size={14} strokeWidth={1.75} className="text-[#34D399]" aria-hidden="true" />
                <span>Free call · Reply within 24 hours</span>
              </div>
              {status === 'error' && (
                <p role="alert" className="text-[12px] text-[#F87171]">The request could not be sent. Please try again.</p>
              )}
              {status === 'selection' && (
                <p role="alert" className="text-[12px] text-[#FBBF24]">Choose both a date and an available time.</p>
              )}
              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full h-11 rounded-[8px] bg-[#2DD4BF] text-[#101114] text-[14px] font-semibold hover:bg-[#5EEAD4] disabled:opacity-50"
              >
                {status === 'sending' ? 'Sending request...' : 'Request a discovery call'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}
