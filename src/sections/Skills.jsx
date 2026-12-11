import Section, { Reveal } from '../components/Section'
import { Icon } from '../components/Icons'
import { SKILL_GROUPS } from '../data'

export default function Skills() {
  return (
    <Section
      id="skills"
      index="02"
      kicker="Technical skills"
      title="The stack I build with"
      intro="Grouped by layer. Highlighted items are used in code you can inspect in the projects below."
    >
      <div className="skills">
        {SKILL_GROUPS.map((group, i) => {
          const GroupIcon = Icon[group.icon]
          return (
            <Reveal as="article" key={group.id} className={`skill-card card skill-card--${group.id}`} delay={i * 0.05} data-tilt="8">
              <header className="skill-card__head">
                <span className="icon-tile"><GroupIcon size={18} /></span>
                <h3>{group.title}</h3>
              </header>
              <ul className="chips">
                {group.items.map((item) => (
                  <li key={item.name} className={`chip ${item.verified ? 'chip--proof' : ''}`}>
                    {item.name}
                    {item.verified && <span className="sr-only"> (used in a public project)</span>}
                  </li>
                ))}
              </ul>
            </Reveal>
          )
        })}
      </div>
      <p className="legend"><span className="chip chip--proof chip--legend" aria-hidden="true">Highlighted</span> used in a public repository or live project</p>
    </Section>
  )
}
