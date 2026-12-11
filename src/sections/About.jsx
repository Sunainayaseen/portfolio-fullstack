import Section, { Reveal } from '../components/Section'
import { ABOUT, CV_PATH } from '../data'
import { Icon } from '../components/Icons'
import { SystemDiagram } from '../components/Hero'

export default function About() {
  return (
    <Section id="about" index="01" kicker="About" title="Software engineer, with AI at the core">
      <div className="about">
        <Reveal className="about__text">
          {ABOUT.paragraphs.map((p) => <p key={p}>{p}</p>)}
          <a href={CV_PATH} className="text-link" target="_blank" rel="noopener noreferrer">
            Download my CV <Icon.download size={16} />
          </a>
        </Reveal>

        <Reveal className="about__side" delay={0.1}>
          <SystemDiagram />
          <dl className="about__facts">
            {ABOUT.facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      <ul className="principles">
        {ABOUT.principles.map((p, i) => (
          <Reveal as="li" key={p.title} className="principle card" delay={i * 0.06} data-tilt="10">
            <span className="principle__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}
