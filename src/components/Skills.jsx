import { ArrowUpRight } from 'lucide-react'
import {
  SiJavascript, SiTypescript, SiPython, SiGraphql,
  SiReact, SiNextdotjs, SiRedux, SiTailwindcss, SiMui,
  SiNodedotjs, SiExpress, SiJsonwebtokens,
  SiMongodb, SiMysql,
  SiGit, SiGithub, SiPostman, SiJest, SiCypress,
  SiFirebase, SiHackerrank,
} from 'react-icons/si'
import { FaHtml5, FaCss3Alt, FaAws, FaMedal } from 'react-icons/fa'
import useAnim from '../hooks/useAnim'
import TiltCard from './TiltCard'

const categories = [
  {
    label: 'Languages',
    skills: [
      { name: 'JavaScript', icon: SiJavascript, accent: true },
      { name: 'TypeScript', icon: SiTypescript, accent: true },
      { name: 'Python', icon: SiPython },
      { name: 'GraphQL', icon: SiGraphql, accent: true },
    ],
  },
  {
    label: 'Frontend',
    skills: [
      { name: 'HTML5', icon: FaHtml5 },
      { name: 'CSS3', icon: FaCss3Alt },
      { name: 'React.js', icon: SiReact, accent: true },
      { name: 'Next.js', icon: SiNextdotjs, accent: true },
      { name: 'Redux', icon: SiRedux },
      { name: 'Tailwind', icon: SiTailwindcss, accent: true },
      { name: 'Material UI', icon: SiMui },
    ],
  },
  {
    label: 'Backend',
    skills: [
      { name: 'Node.js', icon: SiNodedotjs, accent: true },
      { name: 'Express.js', icon: SiExpress },
      { name: 'JWT Auth', icon: SiJsonwebtokens },
    ],
  },
  {
    label: 'Databases',
    skills: [
      { name: 'MongoDB', icon: SiMongodb, accent: true },
      { name: 'MySQL', icon: SiMysql },
    ],
  },
  {
    label: 'Tools & Cloud',
    skills: [
      { name: 'Git', icon: SiGit },
      { name: 'GitHub', icon: SiGithub },
      { name: 'Postman', icon: SiPostman },
      { name: 'Jest', icon: SiJest },
      { name: 'Cypress', icon: SiCypress },
      { name: 'AWS', icon: FaAws, accent: true },
      { name: 'Firebase', icon: SiFirebase },
    ],
  },
]

const certifications = [
  {
    code: '01',
    title: 'Python',
    level: 'Basic',
    issuer: 'HackerRank',
    url: 'https://www.hackerrank.com/certificates/iframe/08b47b2a6694',
  },
  {
    code: '02',
    title: 'JavaScript',
    level: 'Intermediate',
    issuer: 'HackerRank',
    url: 'https://www.hackerrank.com/certificates/iframe/31eb70e7e9ef',
  },
  {
    code: '03',
    title: 'SQL',
    level: 'Advanced',
    issuer: 'HackerRank',
    url: 'https://www.hackerrank.com/certificates/iframe/8c7e1dc3e95a',
  },
]

function CategoryBlock({ cat, idx }) {
  const ref = useAnim()
  const delayCls = idx > 0 ? `anim-delay-${Math.min(idx, 3)}` : ''

  return (
    <div ref={ref} className={`anim-block anim-fade-left ${delayCls}`}>
      <h3 className="font-mono-tabular text-[12px] font-medium text-[#2DD4BF] mb-3">
        {cat.label}
      </h3>
      <div className="flex flex-wrap gap-2.5">
        {cat.skills.map(({ name, icon: Icon, accent }) => (
          <TiltCard
            key={name}
            intensity={12}
            scale={1.05}
            className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-[10px] surface-raised cursor-default"
          >
            <Icon
              style={{ color: accent ? '#2DD4BF' : '#D1D5DB', fontSize: '1.1rem' }}
              aria-hidden="true"
            />
            <span className="text-[13px] font-medium text-[#FFFFFF]">{name}</span>
          </TiltCard>
        ))}
      </div>
    </div>
  )
}

export default function Skills() {
  const headRef = useAnim()
  const certRef = useAnim()

  return (
    <section id="skills" className="py-24 md:py-32 px-6 md:px-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-8">
          <div ref={headRef} className="anim-block anim-fade-up mb-10">
            <p className="font-mono-tabular text-[12px] text-[#2DD4BF] mb-2">
              04 / Expertise
            </p>
            <h2 className="text-[32px] md:text-[38px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#FFFFFF] mb-3">
              Skills & Technologies
            </h2>
            <p className="text-[15px] leading-[1.6] text-[#D1D5DB] max-w-xl">
              Core languages, frontend frameworks, backend services, databases, and cloud tooling used across shipped work
            </p>
          </div>

          <div className="surface-card rounded-[16px] p-6 space-y-7">
            {categories.map((cat, idx) => (
              <CategoryBlock key={cat.label} cat={cat} idx={idx} />
            ))}
          </div>

          <div ref={certRef} className="anim-block anim-fade-up mt-10">
            <p className="font-mono-tabular text-[12px] text-[#9CA3AF] mb-4">
              Verified Certifications
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {certifications.map((cert) => (
                <a
                  key={cert.title}
                  href={cert.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View ${cert.title} (${cert.level}) certificate on ${cert.issuer}`}
                  className="block group"
                >
                  <TiltCard intensity={8} scale={1.02} className="surface-card rounded-[14px] p-4 h-full flex flex-col justify-between gap-4">
                    <div className="flex items-center justify-between">
                      <div className="relative inline-flex items-center">
                        <SiHackerrank style={{ color: '#00EA64', fontSize: '1.75rem' }} aria-hidden="true" />
                        <FaMedal
                          style={{
                            color: '#FBBF24',
                            fontSize: '0.8rem',
                            position: 'absolute',
                            bottom: '-3px',
                            right: '-6px',
                          }}
                          aria-hidden="true"
                        />
                      </div>
                      <ArrowUpRight
                        size={16}
                        strokeWidth={1.75}
                        className="text-[#9CA3AF] group-hover:text-[#2DD4BF] transition-colors duration-150"
                        aria-hidden="true"
                      />
                    </div>
                    <div>
                      <p className="text-[15px] font-semibold text-[#FFFFFF]">
                        {cert.title}
                      </p>
                      <p className="text-[13px] text-[#9CA3AF] mt-0.5">
                        {cert.level} · {cert.issuer}
                      </p>
                    </div>
                  </TiltCard>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right 4 cols kept open for the 3D Isometric Laptop + Database Stack */}
        <div className="hidden lg:block lg:col-span-4" aria-hidden="true" />
      </div>
    </section>
  )
}
