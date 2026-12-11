import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function NotFoundPage() {
  const { pathname } = useLocation()

  useEffect(() => {
    document.title = 'Page not found | Sunaina Yaseen'
    const robots = document.createElement('meta')
    robots.name = 'robots'
    robots.content = 'noindex'
    document.head.appendChild(robots)
    return () => robots.remove()
  }, [])

  return (
    <section className="not-found">
      <div className="container">
        <p className="kicker"><span className="kicker__index">404</span>Not found</p>
        <h1 className="section__title">This route doesn&apos;t exist</h1>
        <pre className="not-found__code"><code>{`GET ${pathname}\n→ 404 Not Found`}</code></pre>
        <div className="hero__ctas">
          <Link to="/" className="btn btn--primary">Back to home</Link>
          <Link to="/#projects" className="btn btn--ghost">View projects</Link>
        </div>
      </div>
    </section>
  )
}
