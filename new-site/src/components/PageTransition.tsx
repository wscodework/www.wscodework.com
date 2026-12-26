import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import { PageTransitionContext } from '../lib/page-transition'
import { BrandMark } from './BrandMark'

const SLATS = 8
const SLAT_MS = 0.38
const STAGGER = 0.032
const COVER_MS = Math.round((SLAT_MS + STAGGER * (SLATS - 1)) * 1000) + 40
const HOLD_MS = 160
const REVEAL_MS = COVER_MS + 40
const EASE = [0.76, 0, 0.24, 1] as const

type Phase = 'idle' | 'cover' | 'reveal'

export function PageTransition({ children }: { children: ReactNode }) {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const reduce = useReducedMotion()
  const [phase, setPhase] = useState<Phase>('idle')
  const phaseRef = useRef<Phase>('idle')
  const pathRef = useRef(pathname)
  const timers = useRef<number[]>([])

  const later = useCallback((fn: () => void, ms: number) => { timers.current.push(window.setTimeout(fn, ms)) }, [])
  const change = useCallback((next: Phase) => { phaseRef.current = next; setPhase(next) }, [])

  const reveal = useCallback(() => {
    if (phaseRef.current !== 'cover') return
    change('reveal')
    later(() => change('idle'), REVEAL_MS)
  }, [change, later])

  const go = useCallback((to: string) => {
    const url = new URL(to, window.location.href)
    if (url.origin !== window.location.origin) { window.location.assign(to); return }
    const target = url.pathname + url.search + url.hash
    if (phaseRef.current !== 'idle') return
    if (reduce || url.pathname === pathRef.current) { navigate(target); return }
    change('cover')
    later(() => navigate(target), COVER_MS)
    later(reveal, COVER_MS + 2000) // safety net if the route never changes
  }, [change, later, navigate, reduce, reveal])

  useEffect(() => {
    if (pathRef.current === pathname) return
    pathRef.current = pathname
    later(reveal, HOLD_MS)
  }, [pathname, later, reveal])

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const link = (event.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null
      if (!link || (link.target && link.target !== '_self') || link.hasAttribute('download')) return
      const url = new URL(link.href)
      if (url.origin !== window.location.origin || url.pathname === window.location.pathname) return
      event.preventDefault()
      event.stopPropagation()
      go(url.pathname + url.search + url.hash)
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [go])

  useEffect(() => () => timers.current.forEach(window.clearTimeout), [])

  const covering = phase === 'cover'
  return <PageTransitionContext.Provider value={go}>
    {children}
    {phase !== 'idle' && <div className="pt-overlay" aria-hidden="true">
      {Array.from({ length: SLATS }, (_, i) => {
        const odd = i % 2 === 1
        return <motion.div key={i} className="pt-slat" style={{ left: `${i * 12.5}%`, transformOrigin: covering === odd ? '50% 0%' : '50% 100%' }}
          initial={{ scaleY: 0 }} animate={{ scaleY: covering ? 1 : 0 }} transition={{ duration: SLAT_MS, delay: i * STAGGER, ease: EASE }} />
      })}
      <motion.div className="pt-logo" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: covering ? 1 : 0, scale: covering ? 1 : 1.05 }} transition={{ duration: 0.28, delay: covering ? 0.28 : 0, ease: 'easeOut' }}>
        <BrandMark />
      </motion.div>
    </div>}
  </PageTransitionContext.Provider>
}
