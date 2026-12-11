import Section, { Reveal } from '../components/Section'
import { EXPERIENCE } from '../data'

export default function Experience() {
  return (
    <Section id="experience" index="03" kicker="Experience" title="Professional experience">
      <ol className="timeline">
        {EXPERIENCE.map((job, i) => (
          <Reveal as="li" key={job.company} className="timeline__item" delay={i * 0.06}>
            <span className="timeline__dot" aria-hidden="true" />
            <article className="xp card" data-tilt="3">
              <header className="xp__head">
                <div>
                  <h3 className="xp__role">{job.role}</h3>
                  <p className="xp__company">
                    {job.href ? (
                      <a href={job.href} target="_blank" rel="noopener noreferrer">{job.company}</a>
                    ) : job.company}
                    <span className="xp__sep" aria-hidden="true">·</span>
                    {job.location}
                  </p>
                </div>
                <div className="xp__meta">
                  <span className="badge">{job.type}</span>
                  <time className="xp__period" title={job.dates}>{job.period}</time>
                </div>
              </header>
              <p className="xp__summary">{job.summary}</p>
              <ul className="xp__points">
                {job.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
              <ul className="tags" aria-label="Skills used">
                {job.tags.map((t) => <li key={t}>{t}</li>)}
              </ul>
            </article>
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}
