import { lazy, Suspense, useEffect, useRef, useState } from 'react'

const Hyperspeed = lazy(() => import('./ui/hyperspeed'))
type Mode = 'idle' | 'live' | 'lite'

/**
 * Hyperspeed light-trail backdrop for the footer.
 * The WebGL scene loads only when the footer is about to scroll into view, is skipped with reduced motion
 * and on software renderers, runs lighter on phones, and steps down to a CSS glow if frames run slow.
 */
function shouldUseLite() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true
  const gl = document.createElement('canvas').getContext('webgl')
  if (!gl) return true
  const info = gl.getExtension('WEBGL_debug_renderer_info')
  const renderer = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : ''
  gl.getExtension('WEBGL_lose_context')?.loseContext()
  return /swiftshader|llvmpipe|software/i.test(renderer)
}

export function HyperspeedBackdrop({ force = false }: { force?: boolean }) {
  const small = typeof window !== 'undefined' && window.matchMedia('(max-width: 700px)').matches
  const host = useRef<HTMLDivElement>(null)
  const [mode, setMode] = useState<Mode>(() => (!force && shouldUseLite() ? 'lite' : 'idle'))

  useEffect(() => {
    const node = host.current
    if (!node || mode !== 'idle') return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setMode('live'); observer.disconnect() }
    }, { rootMargin: '400px' })
    observer.observe(node)
    return () => observer.disconnect()
  }, [mode])

  useEffect(() => {
    if (mode !== 'live' || force) return
    let frame = 0
    let timeout = 0
    const samples: number[] = []
    const probe = () => {
      if (!host.current?.querySelector('canvas')) { timeout = window.setTimeout(probe, 200); return }
      let previous = 0
      const tick = (now: number) => {
        if (previous) samples.push(now - previous)
        previous = now
        if (samples.length < 24) { frame = requestAnimationFrame(tick); return }
        samples.sort((a, b) => a - b)
        if (samples[12] > 34) setMode('lite')
      }
      frame = requestAnimationFrame(tick)
    }
    timeout = window.setTimeout(probe, 900)
    return () => { window.clearTimeout(timeout); cancelAnimationFrame(frame) }
  }, [mode, force])

  return <div ref={host} className="sf-hyper" aria-hidden="true">
    {mode === 'lite' && <div className="sf-lite"><i /><i /><i /></div>}
    {mode === 'live' && <Suspense fallback={null}>
      <Hyperspeed
        curve="gentle" curvature={0.9} speed={0.7} boost={3.5} fov={85} boostFov={120}
        lanes={3} roadWidth={10} medianWidth={2} density={small ? 15 : 26} trailLength={1} lightSize={1.1}
        poles={small ? 8 : 14} dust={small ? 34 : 70} glow={0.55} reflections={0.35} roadOpacity={0.04} steer={0.3}
        tailColors={['#a5b4fc', '#c4b5fd', '#818cf8']}
        headColors={['#7dd3fc', '#38bdf8', '#e0f2fe']}
        poleColors={['#7dd3fc']}
        interactive
      />
    </Suspense>}
    {mode === 'live' && <p className="sf-hint">Hold anywhere to accelerate</p>}
  </div>
}
