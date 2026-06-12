import useAnim from '../hooks/useAnim'
import useScrollProgress from '../hooks/useScrollProgress'

const experiences = [
  {
    role: 'Senior Software Engineer',
    company: 'Brewcode Technologies Pvt Ltd',
    location: 'Hyderabad',
    period: 'July 2023 – Present',
    points: [
      'Lead frontend development using React.js and Next.js for scalable applications',
      'Own critical modules such as checkout, payment flows, and user experience improvements',
      'Collaborate with backend, product, and design teams for end-to-end delivery',
    ],
    projects: [
      {
        name: 'RH.com',
        url: 'https://rh.com',
        desc: 'Luxury E-commerce Platform — Maintained checkout flow and integrated Adyen payment gateway.',
        stack: ['React.js', 'GraphQL', 'Material UI', 'Adyen'],
      },
      {
        name: 'Huskertennis.com',
        url: 'https://huskertennis.com',
        desc: 'Tennis management platform with real-time match updates and scoring via Socket.io.',
        stack: ['Next.js', 'Tailwind CSS', 'Redux', 'Socket.io', 'Express.js', 'MongoDB'],
      },
    ],
  },
  {
    role: 'Frontend Developer',
    company: 'Pericius Technologies',
    location: '',
    period: 'May 2023 – June 2023',
    points: [
      'Developed responsive and user-friendly web interfaces',
      'Converted UI/UX designs into pixel-perfect, high-performance web pages',
      'Integrated frontend applications with backend APIs for dynamic content',
    ],
    projects: [
      {
        name: 'King Insurance',
        url: 'https://www.kingins.com/',
        desc: 'Insurance agency platform serving clients across 18 U.S. states.',
        stack: ['HTML5', 'CSS3', 'JavaScript', 'React.js'],
      },
    ],
  },
]

function ExperienceCard({ exp, i }) {
  const ref = useAnim()
  const isLeft = i % 2 === 0
  return (
    <div ref={ref} className={`animate-on-scroll ${isLeft ? 'fade-left' : 'fade-right'} relative flex flex-col md:flex-row gap-8 mb-16 ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
      {/* Timeline dot */}
      <div className="timeline-dot absolute left-0 md:left-1/2 w-4 h-4 rounded-full top-1 z-20" />
      {/* Horizontal connector — draws from timeline to the card */}
      <div className={`timeline-connector hidden md:block absolute top-3 z-10 ${isLeft ? 'timeline-connector-left' : 'timeline-connector-right'}`} />

      <div className={`md:w-1/2 pl-8 md:pl-0 ${isLeft ? 'md:pr-12' : 'md:pl-12'}`}>
        <div className="rounded-xl p-6" style={{ background: '#2B2B2B', border: '1px solid #374151' }}>
          <div className="flex items-start justify-between flex-wrap gap-2 mb-3">
            <div>
              <h3 className="text-lg font-bold" style={{ color: '#E5E7EB' }}>{exp.role}</h3>
              <p className="text-sm font-medium" style={{ color: '#FFFFFF' }}>{exp.company}{exp.location && `, ${exp.location}`}</p>
            </div>
            <span className="text-xs px-3 py-1 rounded-full" style={{ background: '#1C1C1C', color: '#9CA3AF' }}>{exp.period}</span>
          </div>
          <ul className="mb-4 space-y-1">
            {exp.points.map((p, j) => (
              <li key={j} className="text-sm flex gap-2" style={{ color: '#9CA3AF' }}>
                <span style={{ color: '#FFFFFF' }}>▸</span> {p}
              </li>
            ))}
          </ul>
          <div className="space-y-3">
            {exp.projects.map((proj, j) => (
              <div key={j} className="rounded-lg p-3" style={{ background: '#1C1C1C' }}>
                <a href={proj.url} target="_blank" rel="noreferrer"
                  className="text-sm font-semibold hover:underline" style={{ color: '#FFFFFF' }}>
                  {proj.name} ↗
                </a>
                <p className="text-xs mt-1 mb-2" style={{ color: '#6B7280' }}>{proj.desc}</p>
                <div className="flex flex-wrap gap-1">
                  {proj.stack.map(s => (
                    <span key={s} className="text-xs px-2 py-0.5 rounded" style={{ background: '#2B2B2B', color: '#FFFFFF' }}>{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="hidden md:block md:w-1/2" />
    </div>
  )
}

export default function Experience() {
  const headRef = useAnim()
  const [timelineRef, progress] = useScrollProgress()

  return (
    <section id="experience" className="py-24 px-6" style={{ background: '#1C1C1C' }}>
      <div className="max-w-4xl mx-auto">
        <div ref={headRef} className="animate-on-scroll fade-up">
          <p className="text-sm font-medium tracking-widest uppercase mb-2 text-center" style={{ color: '#FFFFFF' }}>Career</p>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16" style={{ color: '#E5E7EB' }}>Work Experience</h2>
        </div>
        <div ref={timelineRef} className="relative">
          {/* Base gray timeline line */}
          <div
            className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px"
            style={{ background: '#2B2B2B', transform: 'translateX(-50%)' }}
          />
          {/* Scroll-linked white fill */}
          <div
            className="absolute left-0 md:left-1/2 top-0 w-px pointer-events-none"
            style={{
              height: `${progress * 100}%`,
              background: 'linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(255,255,255,0.4) 30%, #FFFFFF 100%)',
              transform: 'translateX(-50%)',
              boxShadow: '0 0 10px rgba(255,255,255,0.35)',
              transition: 'height 0.12s linear',
            }}
          />
          {/* Glowing travelling head */}
          <div
            className="absolute left-0 md:left-1/2 w-2.5 h-2.5 rounded-full pointer-events-none"
            style={{
              top: `${progress * 100}%`,
              background: '#FFFFFF',
              boxShadow: '0 0 14px rgba(255,255,255,0.9), 0 0 30px rgba(255,255,255,0.4)',
              transform: 'translate(-50%, -50%)',
              opacity: progress > 0.005 && progress < 0.995 ? 1 : 0,
              transition: 'opacity 0.3s, top 0.12s linear',
            }}
          />

          {experiences.map((exp, i) => (
            <ExperienceCard key={i} exp={exp} i={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
