import { useEffect, useState } from 'react'
import Section, { Reveal } from '../components/Section'
import { Icon, GitHubIcon } from '../components/Icons'
import { GITHUB_REPOS, PROFILE } from '../data'

const CACHE_KEY = 'gh-repos-v1'
const LANG_COLORS = { Python: '#3572A5', TypeScript: '#3178C6', JavaScript: '#F1E05A' }

// Live "last updated" dates from the public GitHub API. Enhancement only: the cards render
// from static data, and any API failure (offline, rate limit) silently keeps them as they are.
function useRepoActivity() {
  const [live, setLive] = useState(() => {
    try { return JSON.parse(sessionStorage.getItem(CACHE_KEY)) } catch { return null }
  })
  const cached = live !== null

  useEffect(() => {
    if (cached) return undefined
    const ctrl = new AbortController()
    fetch(`https://api.github.com/users/${PROFILE.githubUser}/repos?per_page=100`, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((repos) => {
        if (!Array.isArray(repos)) return
        const map = Object.fromEntries(repos.map((r) => [r.name, { pushed: r.pushed_at, language: r.language }]))
        setLive(map)
        try { sessionStorage.setItem(CACHE_KEY, JSON.stringify(map)) } catch { /* storage unavailable */ }
      })
      .catch(() => {})
    return () => ctrl.abort()
  }, [cached])

  return live || {}
}

const fmt = (iso) => new Date(iso).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })

export default function GitHub() {
  const live = useRepoActivity()

  return (
    <Section
      id="github"
      index="07"
      kicker="Open source"
      title="On GitHub"
      intro="Public repositories behind the projects above."
      className="section--alt"
    >
      <ul className="repo-grid">
        {GITHUB_REPOS.map((repo, i) => {
          const info = live[repo.name] || {}
          const language = info.language || repo.language
          return (
            <Reveal as="li" key={repo.name} delay={i * 0.05}>
              <a
                className="repo card"
                data-tilt="9"
                href={`${PROFILE.github}/${repo.name}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="repo__name">
                  <GitHubIcon size={16} />
                  {PROFILE.githubUser}/<strong>{repo.name}</strong>
                </span>
                <span className="repo__desc">{repo.desc}</span>
                <span className="repo__meta">
                  <span><span className="lang-dot" style={{ background: LANG_COLORS[language] || '#8b93a7' }} />{language}</span>
                  {info.pushed && <span>Updated {fmt(info.pushed)}</span>}
                  <Icon.external size={14} className="repo__ext" />
                </span>
              </a>
            </Reveal>
          )
        })}
      </ul>
      <div className="center">
        <a href={`${PROFILE.github}?tab=repositories`} className="btn btn--ghost" target="_blank" rel="noopener noreferrer">
          <GitHubIcon size={17} /> All repositories on GitHub
        </a>
      </div>
    </Section>
  )
}
