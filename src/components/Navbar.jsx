import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import Logo from './Logo'
import { Icon } from './Icons'
import { CV_PATH, NAV_LINKS } from '../data'
import { scrollToSection } from '../scroll'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  // Highlight the nav item for the section currently in view
  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(Boolean)
    if (!sections.length) return undefined
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id) })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [pathname])

  const go = (id) => (e) => {
    setOpen(false)
    if (scrollToSection(id)) e.preventDefault()
  }

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''} ${open ? 'nav--open' : ''}`}>
      <nav className="nav__inner container" aria-label="Primary">
        <a href="/#top" className="nav__brand" onClick={go('top')} aria-label="Sunaina Yaseen, back to top">
          <Logo />
          <span className="nav__brand-text">
            Sunaina Yaseen
            <span className="nav__brand-role">AI/ML · Full-Stack</span>
          </span>
        </a>

        <button
          type="button"
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="nav-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <Icon.close size={22} /> : <Icon.menu size={22} />}
        </button>

        <div id="nav-menu" className="nav__menu">
          <ul className="nav__links">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`/#${link.id}`}
                  onClick={go(link.id)}
                  className={active === link.id ? 'is-active' : undefined}
                  aria-current={active === link.id ? 'true' : undefined}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a href={CV_PATH} className="btn btn--small btn--ghost nav__cv" target="_blank" rel="noopener noreferrer">
            <Icon.download size={16} /> CV
          </a>
        </div>
      </nav>
    </header>
  )
}
