import { HERO, PROFILE } from '../data'
import { Icon, GitHubIcon } from './Icons'
import { scrollToSection } from '../scroll'

const NODES = [
  { id: 'ui', x: 210, y: 46, w: 196, title: 'Client', sub: 'React · Next.js' },
  { id: 'api', x: 210, y: 146, w: 220, title: 'API layer', sub: 'FastAPI · Flask · REST' },
  { id: 'llm', x: 104, y: 252, w: 176, title: 'LLM + RAG', sub: 'Retrieval · generation' },
  { id: 'cv', x: 316, y: 252, w: 176, title: 'Vision', sub: 'YOLOv8 detection' },
  { id: 'vec', x: 104, y: 352, w: 176, title: 'Vector store', sub: 'Embeddings search' },
  { id: 'sql', x: 316, y: 352, w: 176, title: 'SQL', sub: 'MySQL · PostgreSQL' },
]

const EDGES = [
  'M210 70 V122',
  'M170 170 C170 200 104 200 104 228',
  'M250 170 C250 200 316 200 316 228',
  'M104 276 V328',
  'M316 276 V328',
]

export function SystemDiagram() {
  return (
    <figure className="diagram card" data-tilt="6" aria-hidden="true">
      <div className="diagram__bar">
        <span className="dot" /><span className="dot" /><span className="dot" />
        <span className="diagram__title">system / architecture</span>
      </div>
      <svg viewBox="0 0 420 396" className="diagram__svg">
        <defs>
          <linearGradient id="edgeGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#C084FC" />
            <stop offset="100%" stopColor="#22D3EE" />
          </linearGradient>
        </defs>
        {EDGES.map((d) => (
          <g key={d}>
            <path d={d} className="edge-base" />
            <path d={d} className="edge-flow" stroke="url(#edgeGrad)" />
          </g>
        ))}
        {NODES.map((n) => (
          <g key={n.id} transform={`translate(${n.x - n.w / 2} ${n.y - 24})`} className={`node node--${n.id}`}>
            <rect width={n.w} height="48" rx="11" className="node-box" />
            <circle cx="18" cy="24" r="4" className="node-dot" />
            <text x="32" y="21" className="node-title">{n.title}</text>
            <text x="32" y="37" className="node-sub">{n.sub}</text>
          </g>
        ))}
      </svg>
    </figure>
  )
}

const FLOATERS = [
  { label: 'YOLOv8', sub: 'Computer vision', icon: 'layers', pos: 'a' },
  { label: 'LLM + RAG', sub: 'Grounded answers', icon: 'brain', pos: 'b' },
  { label: 'FastAPI', sub: 'Python APIs', icon: 'server', pos: 'c' },
  { label: 'React', sub: 'Next.js · Vite', icon: 'layout', pos: 'd' },
]

function Portrait() {
  return (
    <div className="portrait-stage">
      <div className="portrait" data-tilt="14">
        <div className="portrait__halo" aria-hidden="true" />
        <div className="portrait__frame">
          <img
            src="/headshot-440.webp"
            srcSet="/headshot-440.webp 440w, /headshot-880.webp 880w"
            sizes="(max-width: 960px) 300px, 400px"
            alt="Portrait of Sunaina Yaseen"
            width="440"
            height="440"
            fetchpriority="high"
            decoding="async"
          />
          <span className="portrait__shine" aria-hidden="true" />
        </div>
        <div className="portrait__badge">
          <span className="pulse" aria-hidden="true" />
          <span>
            <strong>Available</strong>
            <small>AI/ML · Full-Stack roles</small>
          </span>
        </div>
        {FLOATERS.map((f) => {
          const FIcon = Icon[f.icon]
          return (
            <div key={f.label} className={`floater floater--${f.pos}`} aria-hidden="true">
              <span className="floater__icon"><FIcon size={16} /></span>
              <span><strong>{f.label}</strong><small>{f.sub}</small></span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default function Hero() {
  const jump = (id) => (e) => { if (scrollToSection(id)) e.preventDefault() }

  return (
    <section id="hero" className="hero" aria-labelledby="hero-title">
      <div className="hero__bg" aria-hidden="true">
        <span className="blob blob--1" />
        <span className="blob blob--2" />
        <span className="blob blob--3" />
        <span className="hero__floor" />
      </div>
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="eyebrow eyebrow--pill">
            <span className="pulse" aria-hidden="true" />
            {HERO.eyebrow}
          </p>
          <p className="hero__name">{PROFILE.name}</p>
          <h1 id="hero-title" className="hero__title">
            <span>{HERO.headline[0]}</span>
            <span className="gradient-text">{HERO.headline[1]}</span>
          </h1>
          <p className="hero__sub">{HERO.sub}</p>

          <div className="hero__ctas">
            <a href="/#projects" className="btn btn--primary" onClick={jump('projects')}>
              Explore My Projects <Icon.arrowRight size={16} />
            </a>
            <a href={PROFILE.github} className="btn btn--ghost" target="_blank" rel="noopener noreferrer">
              <GitHubIcon size={17} /> View GitHub
            </a>
            <a href="/#contact" className="btn btn--ghost" onClick={jump('contact')}>
              Contact Me
            </a>
          </div>

          <ul className="hero__focus" aria-label="Core focus areas">
            {HERO.focus.map((f) => <li key={f}>{f}</li>)}
          </ul>
        </div>

        <Portrait />
      </div>
    </section>
  )
}
