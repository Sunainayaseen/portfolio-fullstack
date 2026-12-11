// Pointer-driven 3D tilt for any element with a `data-tilt` attribute (value = max degrees).
// Writes CSS variables only (--rx, --ry, --gx, --gy); the look lives in index.css.
// Disabled for touch devices and for users who prefer reduced motion.
export function initTilt() {
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!fine || reduce) return () => {}

  let current = null
  let frame = 0

  const reset = (el) => {
    el.classList.remove('is-tilting')
    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--ry', '0deg')
  }

  const onMove = (e) => {
    const el = e.target.closest?.('[data-tilt]')
    if (current && current !== el) reset(current)
    current = el
    if (!el) return
    cancelAnimationFrame(frame)
    frame = requestAnimationFrame(() => {
      const r = el.getBoundingClientRect()
      const px = (e.clientX - r.left) / r.width
      const py = (e.clientY - r.top) / r.height
      const max = Number(el.dataset.tilt) || 8
      el.style.setProperty('--rx', `${((0.5 - py) * max).toFixed(2)}deg`)
      el.style.setProperty('--ry', `${((px - 0.5) * max).toFixed(2)}deg`)
      el.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`)
      el.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`)
      el.classList.add('is-tilting')
    })
  }

  const onLeave = () => {
    if (current) reset(current)
    current = null
  }

  window.addEventListener('pointermove', onMove, { passive: true })
  document.documentElement.addEventListener('pointerleave', onLeave)
  return () => {
    cancelAnimationFrame(frame)
    window.removeEventListener('pointermove', onMove)
    document.documentElement.removeEventListener('pointerleave', onLeave)
  }
}
