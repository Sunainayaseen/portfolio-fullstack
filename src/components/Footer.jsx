import Logo from './Logo'
import { GitHubIcon, LinkedInIcon, Icon } from './Icons'
import { NAV_LINKS, PROFILE } from '../data'
import { scrollToSection } from '../scroll'

export default function Footer() {
  const go = (id) => (e) => { if (scrollToSection(id)) e.preventDefault() }

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <Logo size={32} />
          <div>
            <p className="footer__name">{PROFILE.name}</p>
            <p className="footer__role">AI/ML Engineer · Full-Stack Developer · {PROFILE.location}</p>
          </div>
        </div>

        <nav aria-label="Footer">
          <ul className="footer__links">
            {NAV_LINKS.map((l) => (
              <li key={l.id}><a href={`/#${l.id}`} onClick={go(l.id)}>{l.label}</a></li>
            ))}
          </ul>
        </nav>

        <ul className="footer__social">
          <li><a href={`mailto:${PROFILE.email}`} aria-label="Email"><Icon.mail size={18} /></a></li>
          <li><a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)"><LinkedInIcon size={18} /></a></li>
          <li><a href={PROFILE.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub (opens in a new tab)"><GitHubIcon size={18} /></a></li>
        </ul>
      </div>
      <div className="container footer__bottom">
        <p>© {new Date().getFullYear()} {PROFILE.name}</p>
        <p>Built with React &amp; Vite</p>
      </div>
    </footer>
  )
}
