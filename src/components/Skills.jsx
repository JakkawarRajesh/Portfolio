import { useEffect, useRef } from 'react'
import {
  SiJavascript, SiTypescript, SiPython, SiGraphql,
  SiReact, SiNextdotjs, SiRedux, SiTailwindcss, SiMui,
  SiNodedotjs, SiExpress, SiJsonwebtokens,
  SiMongodb, SiMysql,
  SiGit, SiGithub, SiPostman, SiJest, SiCypress,
  SiFirebase, SiHackerrank,
} from 'react-icons/si'
import { FaHtml5, FaCss3Alt, FaAws, FaMedal } from 'react-icons/fa'

const categories = [
  {
    label: 'Languages',
    skills: [
      { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
      { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
      { name: 'Python', icon: SiPython, color: '#3776AB' },
      { name: 'GraphQL', icon: SiGraphql, color: '#E10098' },
    ],
  },
  {
    label: 'Frontend',
    skills: [
      { name: 'HTML5', icon: FaHtml5, color: '#E34F26' },
      { name: 'CSS3', icon: FaCss3Alt, color: '#1572B6' },
      { name: 'React.js', icon: SiReact, color: '#61DAFB' },
      { name: 'Next.js', icon: SiNextdotjs, color: '#E5E7EB' },
      { name: 'Redux', icon: SiRedux, color: '#764ABC' },
      { name: 'Tailwind', icon: SiTailwindcss, color: '#06B6D4' },
      { name: 'Material UI', icon: SiMui, color: '#007FFF' },
    ],
  },
  {
    label: 'Backend',
    skills: [
      { name: 'Node.js', icon: SiNodedotjs, color: '#339933' },
      { name: 'Express.js', icon: SiExpress, color: '#E5E7EB' },
      { name: 'JWT Auth', icon: SiJsonwebtokens, color: '#D63AFF' },
    ],
  },
  {
    label: 'Databases',
    skills: [
      { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
      { name: 'MySQL', icon: SiMysql, color: '#4479A1' },
    ],
  },
  {
    label: 'Tools & Cloud',
    skills: [
      { name: 'Git', icon: SiGit, color: '#F05032' },
      { name: 'GitHub', icon: SiGithub, color: '#E5E7EB' },
      { name: 'Postman', icon: SiPostman, color: '#FF6C37' },
      { name: 'Jest', icon: SiJest, color: '#C21325' },
      { name: 'Cypress', icon: SiCypress, color: '#17202C' },
      { name: 'AWS', icon: FaAws, color: '#FF9900' },
      { name: 'Firebase', icon: SiFirebase, color: '#FFCA28' },
    ],
  },
]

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

function CategoryRow({ cat, index }) {
  const ref = useAnim()
  const delays = ['', 'delay-100', 'delay-200', 'delay-300', 'delay-400']
  return (
    <div ref={ref} className={`animate-on-scroll fade-left ${delays[index] || ''}`}>
      <h3 className="text-sm font-semibold uppercase tracking-widest mb-4" style={{ color: '#FFFFFF' }}>
        {cat.label}
      </h3>
      <div className="flex flex-wrap gap-3">
        {cat.skills.map(({ name, icon: Icon, color }) => (
          <div key={name}
            className="flex items-center gap-2 px-4 py-2 rounded-lg cursor-default skill-card"
            style={{ background: '#2B2B2B', border: '1px solid #374151' }}
            onMouseMove={e => {
              const r = e.currentTarget.getBoundingClientRect()
              const x = ((e.clientY - r.top) / r.height - 0.5) * 14
              const y = ((e.clientX - r.left) / r.width - 0.5) * -14
              e.currentTarget.style.transform = `perspective(500px) rotateX(${x}deg) rotateY(${y}deg) scale(1.08)`
              e.currentTarget.style.boxShadow = '0 16px 32px rgba(0,0,0,0.4)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = ''
              e.currentTarget.style.boxShadow = ''
            }}
          >
            <Icon style={{ color, fontSize: '1.1rem' }} />
            <span className="text-sm font-medium" style={{ color: '#E5E7EB' }}>{name}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Skills() {
  const headRef = useAnim()
  const certRef = useAnim()
  return (
    <section id="skills" className="py-24 px-6" style={{ background: '#1C1C1C' }}>
      <div className="max-w-5xl mx-auto">
        <div ref={headRef} className="animate-on-scroll fade-up">
          <p className="text-sm font-medium tracking-widest uppercase mb-2 text-center" style={{ color: '#FFFFFF' }}>Expertise</p>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16" style={{ color: '#E5E7EB' }}>Skills & Technologies</h2>
        </div>

        <div className="space-y-10">
          {categories.map((cat, i) => (
            <CategoryRow key={cat.label} cat={cat} index={i} />
          ))}
        </div>

        <div ref={certRef} className="animate-on-scroll fade-up mt-16">
          <p className="text-sm tracking-widest uppercase mb-8" style={{ color: '#6B7280' }}>Certifications</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              { title: 'JavaScript', level: 'Intermediate', issuer: 'HackerRank' },
              { title: 'SQL', level: 'Advanced', issuer: 'HackerRank' },
            ].map(cert => (
              <div key={cert.title} className="flex items-center gap-5 py-5"
                style={{ borderBottom: '1px solid #2B2B2B' }}>
                <div className="relative">
                  <SiHackerrank style={{ color: '#00EA64', fontSize: '2rem' }} />
                  <FaMedal style={{ color: '#FFD700', fontSize: '0.85rem', position: 'absolute', bottom: '-4px', right: '-4px' }} />
                </div>
                <div>
                  <p className="text-base font-semibold" style={{ color: '#E5E7EB' }}>{cert.title}</p>
                  <p className="text-sm" style={{ color: '#6B7280' }}>{cert.level} · {cert.issuer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
