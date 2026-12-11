import { useEffect, useRef, useState } from 'react'

// Fades content up once as it enters the viewport. Uses the CSS `translate` property
// (not `transform`), so it composes with the 3D tilt applied to the same element.
export function Reveal({ as: Tag = 'div', delay = 0, className = '', style, children, ...rest }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    if (!('IntersectionObserver' in window)) { setShown(true); return undefined }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setShown(true); io.disconnect() }
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <Tag
      ref={ref}
      className={`reveal ${shown ? 'is-in' : ''} ${className}`}
      style={{ ...style, '--d': `${delay}s` }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

export default function Section({ id, index, kicker, title, intro, className = '', children }) {
  return (
    <section id={id} className={`section ${className}`} aria-labelledby={`${id}-title`}>
      <div className="container">
        <Reveal as="header" className="section__head">
          <p className="kicker">
            {index && <span className="kicker__index">{index}</span>}
            {kicker}
          </p>
          <h2 id={`${id}-title`} className="section__title">{title}</h2>
          {intro && <p className="section__intro">{intro}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  )
}
