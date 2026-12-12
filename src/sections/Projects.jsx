import { useEffect, useRef, useState } from 'react'
import Section, { Reveal } from '../components/Section'
import { Icon, GitHubIcon } from '../components/Icons'
import { AI_PROJECTS, WEB_PROJECTS } from '../data'

function Status({ status }) {
  return (
    <span className={`status status--${status.tone}`}>
      <span className="status__dot" aria-hidden="true" />
      {status.label}
    </span>
  )
}

function Links({ project, compact = false }) {
  return (
    <>
      {project.live && (
        <a href={project.live} className={`btn ${compact ? 'btn--small' : ''} btn--primary`} target="_blank" rel="noopener noreferrer">
          Live Demo <Icon.external size={15} />
          <span className="sr-only"> for {project.title} (opens in a new tab)</span>
        </a>
      )}
      {project.github && (
        <a href={project.github} className={`btn ${compact ? 'btn--small' : ''} btn--ghost`} target="_blank" rel="noopener noreferrer">
          <GitHubIcon size={15} /> Code
          <span className="sr-only"> for {project.title} on GitHub (opens in a new tab)</span>
        </a>
      )}
    </>
  )
}

// Preview for projects without a public deployment: the planned architecture, not a mock screenshot.
function ArchPreview({ steps }) {
  return (
    <div className="arch-preview" aria-hidden="true">
      {steps.map((s, i) => (
        <div key={s.label} className="arch-preview__row">
          <span className="arch-preview__node">{s.label}</span>
          {i < steps.length - 1 && <span className="arch-preview__link" />}
        </div>
      ))}
    </div>
  )
}

function Preview({ project, eager = false }) {
  if (project.image) {
    return (
      <div className="preview">
        <img
          src={project.image}
          alt={project.imageAlt}
          width="960"
          height="510"
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
        />
      </div>
    )
  }
  return <div className="preview preview--arch"><ArchPreview steps={project.architecture} /></div>
}

function ProjectCard({ project, onOpen, featured = false, index = 0 }) {
  return (
    <Reveal as="article" className={`project card ${featured ? 'project--featured' : ''}`} delay={index * 0.06} data-tilt={featured ? 4 : 7}>
      <Preview project={project} />
      <div className="project__body">
        <Status status={project.status} />
        <h3 className="project__title">{project.title}</h3>
        <p className="project__tagline">{project.tagline}</p>
        <p className="project__summary">{project.summary}</p>
        {featured && (
          <ul className="project__highlights">
            {project.features.slice(0, 4).map((f) => (
              <li key={f}><Icon.check size={15} />{f}</li>
            ))}
          </ul>
        )}
        <ul className="tags" aria-label="Technology stack">
          {project.stack.map((t) => <li key={t}>{t}</li>)}
        </ul>
        <div className="project__actions">
          <button type="button" className="btn btn--small btn--quiet" onClick={() => onOpen(project)}>
            Details &amp; architecture <Icon.arrowRight size={15} />
          </button>
          {(project.live || project.github) && (
            <div className="project__links"><Links project={project} compact /></div>
          )}
        </div>
      </div>
    </Reveal>
  )
}

function ProjectDialog({ project, onClose }) {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    if (project && dialog && !dialog.open) dialog.showModal()
  }, [project])

  if (!project) return null

  return (
    <dialog
      ref={ref}
      className="dialog"
      aria-labelledby="dialog-title"
      onClose={onClose}
      onClick={(e) => { if (e.target === ref.current) ref.current.close() }}
    >
      <div className="dialog__panel">
        <header className="dialog__head">
          <div>
            <Status status={project.status} />
            <h3 id="dialog-title" className="dialog__title">{project.title}</h3>
            <p className="project__tagline">{project.tagline}</p>
          </div>
          <button type="button" className="icon-btn" onClick={() => ref.current.close()} aria-label="Close project details">
            <Icon.close size={20} />
          </button>
        </header>

        {project.image && <Preview project={project} eager />}

        <p className="dialog__summary">{project.summary}</p>

        <div className="dialog__grid">
          <section>
            <h4 className="dialog__label">{project.featuresLabel}</h4>
            <ul className="checklist">
              {project.features.map((f) => <li key={f}><Icon.check size={15} />{f}</li>)}
            </ul>
          </section>
          <section>
            <h4 className="dialog__label">Architecture</h4>
            <ol className="arch-list">
              {project.architecture.map((a) => (
                <li key={a.label}>
                  <strong>{a.label}</strong>
                  <span>{a.detail}</span>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <h4 className="dialog__label">Technology stack</h4>
        <ul className="tags">
          {project.stack.map((t) => <li key={t}>{t}</li>)}
        </ul>

        {project.status.tone === 'progress' && (
          <p className="dialog__note">
            This project is in progress and its source code is not public yet, so the list above is its scope and design.
            Ask me for a walkthrough.
          </p>
        )}

        {(project.live || project.github) && (
          <div className="dialog__actions"><Links project={project} /></div>
        )}
      </div>
    </dialog>
  )
}

export default function Projects() {
  const [open, setOpen] = useState(null)
  const [featured, ...aiRest] = AI_PROJECTS

  return (
    <>
      <Section
        id="projects"
        index="04"
        kicker="Featured AI/ML projects"
        title="Intelligent systems"
        intro="Computer vision, LLM applications and retrieval systems, with each project’s status stated plainly."
      >
        <ProjectCard project={featured} onOpen={setOpen} featured />
        <div className="project-grid">
          {aiRest.map((p, i) => <ProjectCard key={p.id} project={p} onOpen={setOpen} index={i} />)}
        </div>
      </Section>

      <Section
        id="fullstack"
        index="05"
        kicker="Full-stack development"
        title="Shipped to production"
        intro="Full-stack web applications that are live today. Open any of them and try it."
        className="section--alt"
      >
        <div className="project-grid">
          {WEB_PROJECTS.map((p, i) => <ProjectCard key={p.id} project={p} onOpen={setOpen} index={i} />)}
        </div>
      </Section>

      <ProjectDialog key={open?.id} project={open} onClose={() => setOpen(null)} />
    </>
  )
}
