import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import type { LiquidDragItem } from './ui/liquid-drag'
import { ErrorBoundary } from './ErrorBoundary'

const LiquidDrag = lazy(() => import('./ui/liquid-drag'))

const supportsWebgl2 = () => !!document.createElement('canvas').getContext('webgl2')

/**
 * Drag or use the arrows to move between a project's screens. Loads when it is about to appear.
 * Without WebGL 2 it falls back to a plain swipe row, so the screenshots are always reachable.
 */
export function CaseViewer({ items, label }: { items: LiquidDragItem[]; label: string }) {
  const host = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(false)
  const [webgl] = useState(supportsWebgl2)

  useEffect(() => {
    const node = host.current
    if (!node) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setNear(true); observer.disconnect() }
    }, { rootMargin: '500px' })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const list = <ul className="shot-gallery-list">
    {items.map((item) => <li key={item.image}><img src={item.image} alt={item.alt ?? item.title} loading="lazy" width={1100} height={525} /><span>{item.title}</span></li>)}
  </ul>

  return <div ref={host} className="case-viewer">
    {near && webgl && <ErrorBoundary fallback={list}><Suspense fallback={null}>
      <LiquidDrag items={items} ariaLabel={label} fontFamily="'Plus Jakarta Sans', Arial, sans-serif" fontWeight={700} titleSize={0.92} duration={0.9} maxDpr={2} rotateImages={false} />
    </Suspense></ErrorBoundary>}
    {near && !webgl && list}
  </div>
}
