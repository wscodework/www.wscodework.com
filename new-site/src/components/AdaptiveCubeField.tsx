import { lazy, Suspense, useEffect, useRef, useState } from 'react'

const BackgroundCubesGrid = lazy(() => import('./ui/background-cubes-grid').then((module) => ({ default: module.BackgroundCubesGrid })))
type Mode = 'checking' | 'webgl' | 'lite'

export function AdaptiveCubeField() {
  const [mode, setMode] = useState<Mode>('checking')
  const host = useRef<HTMLDivElement>(null)
  const [phone] = useState(() => typeof window !== 'undefined' && window.matchMedia('(max-width: 700px)').matches)

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setMode('lite')
        return
      }
      const canvas = document.createElement('canvas')
      const gl = canvas.getContext('webgl')
      if (!gl) {
        setMode('lite')
        return
      }
      const info = gl.getExtension('WEBGL_debug_renderer_info')
      const renderer = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : ''
      gl.getExtension('WEBGL_lose_context')?.loseContext()
      setMode(/swiftshader|llvmpipe|software/i.test(renderer) ? 'lite' : 'webgl')
    }, 0)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (mode !== 'webgl') return
    let frame = 0
    let timeout = 0
    const samples: number[] = []
    const probe = () => {
      if (!host.current?.querySelector('canvas')) {
        timeout = window.setTimeout(probe, 150)
        return
      }
      let previous = 0
      const tick = (now: number) => {
        if (previous) samples.push(now - previous)
        previous = now
        if (samples.length < 10) {
          frame = window.requestAnimationFrame(tick)
        } else {
          samples.sort((a, b) => a - b)
          if (samples[5] > (phone ? 42 : 28)) setMode('lite')
        }
      }
      frame = window.requestAnimationFrame(tick)
    }
    timeout = window.setTimeout(probe, 450)
    return () => {
      window.clearTimeout(timeout)
      window.cancelAnimationFrame(frame)
    }
  }, [mode, phone])

  return <div ref={host} className="cube-performance-host">
    {mode === 'webgl' ? <Suspense fallback={<div className="cube-lite" />}><BackgroundCubesGrid variant="isometric" cellSize={phone ? 104 : 82} gap={0.05} topColor="#c7e2e0" leftColor="#66a5a3" rightColor="#82bbb8" glowColor="#cffff8" glow={.9} amplitude={.55} speed={3.8} damping={.56} idleDelay={.15} idleRipples /></Suspense> : <div className="cube-lite"><div className="cube-lite-wave" /></div>}
  </div>
}
