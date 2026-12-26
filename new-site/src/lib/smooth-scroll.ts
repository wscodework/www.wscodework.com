import Lenis from 'lenis'

let instance: Lenis | null = null

export function startSmoothScroll() {
  if (instance || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.95, anchors: true, allowNestedScroll: true })
  instance = lenis
  let frame = requestAnimationFrame(function tick(time) {
    lenis.raf(time)
    frame = requestAnimationFrame(tick)
  })
  return () => { cancelAnimationFrame(frame); lenis.destroy(); instance = null }
}

/** Jump or glide to a target, using Lenis when it is running and the browser otherwise. */
export function scrollToTarget(target: number | HTMLElement, immediate = false) {
  if (instance) { instance.scrollTo(target, { immediate, offset: typeof target === 'number' ? 0 : -70 }); return }
  if (typeof target === 'number') window.scrollTo({ top: target, behavior: immediate ? 'instant' : 'smooth' })
  else target.scrollIntoView({ behavior: immediate ? 'instant' : 'smooth' })
}
