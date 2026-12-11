import Section, { Reveal } from '../components/Section'
import { Icon } from '../components/Icons'
import { CERTIFICATIONS, EDUCATION } from '../data'

export default function Credentials() {
  return (
    <Section id="credentials" index="06" kicker="Certifications & education" title="Credentials">
      <div className="creds">
        <div>
          <h3 className="subhead"><Icon.award size={18} /> Certifications</h3>
          <ul className="cert-list">
            {CERTIFICATIONS.map((c, i) => (
              <Reveal as="li" key={c.name} className="cert card" delay={i * 0.05} data-tilt="6">
                <span className="cert__mark" aria-hidden="true">{c.issuer.charAt(0)}</span>
                <div className="cert__body">
                  <h4 className="cert__name">{c.name}</h4>
                  <p className="cert__issuer">{c.issuer}</p>
                  {(c.detail || c.date) && <p className="cert__detail">{[c.date, c.detail].filter(Boolean).join(' · ')}</p>}
                  {c.credentialId && <p className="cert__detail">Credential ID: {c.credentialId}</p>}
                  {c.url && (
                    <a href={c.url} className="text-link" target="_blank" rel="noopener noreferrer">
                      Verify credential <Icon.external size={14} />
                    </a>
                  )}
                </div>
              </Reveal>
            ))}
          </ul>
        </div>

        <div id="education">
          <h3 className="subhead"><Icon.cap size={18} /> Education</h3>
          {EDUCATION.map((e) => (
            <Reveal as="article" key={e.degree} className="edu card" data-tilt="8">
              <p className="edu__period">{e.period}</p>
              <h4 className="edu__degree">{e.degree}</h4>
              <p className="edu__school"><Icon.pin size={15} /> {e.school}</p>
              <p className="edu__detail">{e.detail}</p>
              <p className="edu__highlight">{e.highlight}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}
