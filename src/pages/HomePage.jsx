import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Hero from '../components/Hero'
import About from '../sections/About'
import Skills from '../sections/Skills'
import Experience from '../sections/Experience'
import Projects from '../sections/Projects'
import Credentials from '../sections/Credentials'
import GitHub from '../sections/GitHub'
import ContactSection from '../components/ContactSection'

const TITLE = 'Sunaina Yaseen | AI/ML Engineer & Full-Stack Developer'

// Old multi-page URLs (/projects, /about, …) still work: they open the home page at that section.
export default function HomePage({ section }) {
  const { hash } = useLocation()

  useEffect(() => {
    document.title = TITLE
  }, [])

  useEffect(() => {
    const id = section || hash.replace('#', '')
    if (!id) return
    // Wait one frame so the sections are laid out before jumping
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: 'start' }))
  }, [section, hash])

  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Credentials />
      <GitHub />
      <ContactSection />
    </>
  )
}
