import { ArrowUpRight } from 'lucide-react'
import useAnim from '../hooks/useAnim'
import useScrollProgress from '../hooks/useScrollProgress'
import TiltCard from './TiltCard'

const stackLayers = [
  { index: '01', name: 'Frontend UI', detail: 'React.js, Next.js, Tailwind CSS' },
  { index: '02', name: 'Realtime Core', detail: 'Socket.io, Redux state sync' },
  { index: '03', name: 'Commerce & API', detail: 'GraphQL, Adyen, Express.js' },
  { index: '04', name: 'Database & Cloud', detail: 'MongoDB, MySQL, AWS' },
]

const experiences = [
  {
    role: 'Senior Software Engineer',
    company: 'Brewcode Technologies Pvt Ltd',
    location: 'Hyderabad',
    period: 'Jul 2023 – Present',
    points: [
      'Lead frontend architecture using React.js and Next.js for scalable web applications',
      'Own critical checkout, payment gateway integration, and conversion flows',
      'Collaborate across backend, product, and design teams for end-to-end delivery',
    ],
    projects: [
      {
        name: 'RH.com',
        url: 'https://rh.com',
        desc: 'Luxury e-commerce platform — maintained checkout flow and integrated Adyen payment gateway.',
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
    period: 'May 2023 – Jun 2023',
    points: [
      'Built responsive web interfaces across desktop and mobile breakpoints',
      'Translated UI/UX designs into pixel-accurate, high-performance web pages',
      'Connected frontend views with backend REST APIs for dynamic content',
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

function ExperienceCard({ exp, index }) {
  const ref = useAnim()

  return (
    <article
      ref={ref}
      className={`anim-block anim-fade-up ${index === 1 ? 'anim-delay-1' : ''} relative pl-8`}
    >
      <span
        aria-hidden="true"
        className="timeline-node absolute left-0 top-5 w-3 h-3 -translate-x-1/2 rounded-full z-10"
      />
      <span
        aria-hidden="true"
        className="timeline-connector hidden sm:block absolute left-1.5 top-[25px] z-0"
      />

      <TiltCard intensity={3.5} scale={1.008} className="surface-card rounded-[16px] p-6">
        <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
          <div>
            <h3 className="text-[19px] font-semibold text-[#FFFFFF] leading-snug">
              {exp.role}
            </h3>
            <p className="text-[14px] text-[#2DD4BF] font-medium mt-1">
              {exp.company}
              {exp.location ? `, ${exp.location}` : ''}
            </p>
          </div>
          <span className="font-mono-tabular text-[12px] px-3 py-1 rounded-full surface-raised text-[#D1D5DB]">
            {exp.period}
          </span>
        </div>

        <ul className="space-y-2 mb-6">
          {exp.points.map((point) => (
            <li key={point} className="flex items-start gap-3 text-[14px] leading-[1.6] text-[#D1D5DB]">
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 rounded-full bg-[#2DD4BF] mt-2 shrink-0"
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        <div className="grid grid-cols-1 gap-3">
          {exp.projects.map((proj) => (
            <div key={proj.name} className="surface-raised rounded-[10px] p-4">
              <div className="flex items-center justify-between gap-2">
                <a
                  href={proj.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#FFFFFF] hover:text-[#2DD4BF] transition-colors duration-150"
                >
                  <span>{proj.name}</span>
                  <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
                </a>
              </div>
              <p className="text-[13px] leading-[1.5] text-[#9CA3AF] mt-1.5 mb-3">
                {proj.desc}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {proj.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono-tabular text-[11px] px-2.5 py-0.5 rounded-[5px] border"
                    style={{
                      backgroundColor: 'var(--bg-page)',
                      borderColor: 'var(--border-hairline)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </TiltCard>
    </article>
  )
}

export default function Experience() {
  const headRef = useAnim()
  const [timelineRef, timelineBarRef] = useScrollProgress()

  return (
    <section id="experience" className="py-24 md:py-32 px-6 md:px-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left stage reserved for the expanding 3D Full-Stack Workstation */}
        <div className="hidden lg:flex lg:col-span-5 lg:sticky lg:top-24 min-h-[600px] flex-col justify-end pointer-events-none">
          <div className="surface-card rounded-[14px] p-4 space-y-2.5 max-w-[330px]">
            <p className="font-mono-tabular text-[12px] text-[#2DD4BF] mb-1">
              Full-stack architecture nodes
            </p>
            {stackLayers.map((layer) => (
              <div key={layer.index} className="flex items-baseline justify-between gap-3 text-[12px]">
                <span className="text-[#FFFFFF] shrink-0 font-medium">
                  <span className="font-mono-tabular text-[#2DD4BF] mr-2">{layer.index}</span>
                  {layer.name}
                </span>
                <span className="text-[#9CA3AF] text-right truncate">{layer.detail}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right timeline */}
        <div className="lg:col-span-7">
          <div ref={headRef} className="anim-block anim-fade-up mb-10">
            <p className="font-mono-tabular text-[12px] text-[#2DD4BF] mb-2">
              02 / Career & Experience
            </p>
            <h2 className="text-[32px] md:text-[38px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#FFFFFF] mb-3">
              Work Experience
            </h2>
            <p className="text-[15px] leading-[1.6] text-[#D1D5DB] max-w-xl">
              Production delivery across high-traffic luxury e-commerce checkout pipelines, Socket.io real-time platforms, and multi-state insurance portals
            </p>
          </div>

          <div ref={timelineRef} className="relative">
            <div
              aria-hidden="true"
              className="absolute left-0 top-5 bottom-5 w-px"
              style={{ backgroundColor: 'var(--border-hairline)' }}
            />
            <div
              ref={timelineBarRef}
              aria-hidden="true"
              className="absolute left-0 top-5 bottom-5 w-[2px] -translate-x-[0.5px] origin-top pointer-events-none"
              style={{
                background: 'linear-gradient(to bottom, var(--accent), rgba(45, 212, 191, 0.25))',
                transform: 'scaleY(0)',
              }}
            />

            <div className="space-y-10">
              {experiences.map((exp, idx) => (
                <ExperienceCard key={exp.company} exp={exp} index={idx} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
