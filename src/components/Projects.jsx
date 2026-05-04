import { useEffect, useRef } from 'react'
import { FaExternalLinkAlt } from 'react-icons/fa'

const projects = [
  {
    title: 'RH.com',
    desc: 'Luxury e-commerce platform with end-to-end checkout flow and Adyen payment gateway integration.',
    url: 'https://rh.com',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80',
    stack: ['React.js', 'GraphQL', 'Material UI', 'Adyen'],
    tag: 'E-Commerce',
  },
  {
    title: 'Huskertennis.com',
    desc: 'Real-time tennis management platform with live match scoring, player tracking, and Socket.io updates.',
    url: 'https://huskertennis.com',
    image: 'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=600&q=80',
    stack: ['Next.js', 'Redux', 'Socket.io', 'MongoDB'],
    tag: 'Sports Tech',
  },
  {
    title: 'King Insurance',
    desc: 'Insurance agency platform serving clients across 18 U.S. states with responsive UI and optimized performance.',
    url: 'https://www.kingins.com/',
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600&q=80',
    stack: ['React.js', 'HTML5', 'CSS3', 'JavaScript'],
    tag: 'Insurance',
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

function ProjectCard({ p, i }) {
  const ref = useAnim()
  const delays = ['delay-100', 'delay-200', 'delay-300']
  return (
    <div ref={ref}
      className={`animate-on-scroll scale-up ${delays[i] || ''} rounded-xl overflow-hidden group transition-transform duration-300 hover:-translate-y-2`}
      style={{ background: '#1C1C1C', border: '1px solid #374151' }}
    >
      <div className="relative overflow-hidden h-48">
        <img src={p.image} alt={p.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4"
          style={{ background: 'rgba(0,0,0,0.75)' }}>
          <a href={p.url} target="_blank" rel="noreferrer"
            className="p-3 rounded-full text-white hover:scale-110 transition-transform"
            style={{ background: 'rgba(0,0,0,0.3)' }}>
            <FaExternalLinkAlt />
          </a>
        </div>
        <span className="absolute top-3 left-3 text-xs px-2 py-1 rounded-full font-medium"
          style={{ background: '#FFFFFF', color: '#1C1C1C' }}>{p.tag}</span>
      </div>
      <div className="p-5">
        <h3 className="text-lg font-bold mb-2" style={{ color: '#E5E7EB' }}>{p.title}</h3>
        <p className="text-sm mb-4 leading-relaxed" style={{ color: '#6B7280' }}>{p.desc}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {p.stack.map(s => (
            <span key={s} className="text-xs px-2 py-1 rounded" style={{ background: '#2B2B2B', color: '#FFFFFF' }}>{s}</span>
          ))}
        </div>
        <a href={p.url} target="_blank" rel="noreferrer"
          className="text-sm font-medium flex items-center gap-1 hover:gap-2 transition-all"
          style={{ color: '#FFFFFF' }}>
          View Project <FaExternalLinkAlt className="text-xs" />
        </a>
      </div>
    </div>
  )
}

export default function Projects() {
  const headRef = useAnim()
  return (
    <section id="projects" className="py-24 px-6" style={{ background: '#2B2B2B' }}>
      <div className="max-w-6xl mx-auto">
        <div ref={headRef} className="animate-on-scroll fade-up">
          <p className="text-sm font-medium tracking-widest uppercase mb-2 text-center" style={{ color: '#FFFFFF' }}>Portfolio</p>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4" style={{ color: '#E5E7EB' }}>Featured Projects</h2>
          <p className="text-center mb-16 max-w-xl mx-auto" style={{ color: '#6B7280' }}>
            A selection of real-world projects I've built and shipped.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => <ProjectCard key={i} p={p} i={i} />)}
        </div>
      </div>
    </section>
  )
}
