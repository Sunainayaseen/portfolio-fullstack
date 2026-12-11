// Smoothly scroll to an in-page section and keep the URL in sync.
// Returns false when the section isn't on the current page, so the caller lets the link navigate instead.
export function scrollToSection(id) {
  const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
  if (id === 'top') {
    if (!document.getElementById('hero')) return false
    window.scrollTo({ top: 0, behavior })
    window.history.replaceState(null, '', '/')
    return true
  }
  const el = document.getElementById(id)
  if (!el) return false
  el.scrollIntoView({ behavior, block: 'start' })
  window.history.replaceState(null, '', `/#${id}`)
  return true
}
