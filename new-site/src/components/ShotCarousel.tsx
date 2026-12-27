import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import type { FlexCarouselItem } from './ui/flex-carousel'
import { ErrorBoundary } from './ErrorBoundary'

const FlexCarousel = lazy(() => import('./ui/flex-carousel'))

const supportsWebgl2 = () => !!document.createElement('canvas').getContext('webgl2')

/**
 * Drag, scroll or use the arrow keys to move through screenshots. Each one keeps its own shape, so nothing is cropped.
 * It loads only when it is about to appear, and falls back to a plain swipe row when WebGL 2 is unavailable.
 */
export function ShotCarousel({ items }: { items: FlexCarouselItem[] }) {
  const host = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(false)
  const [webgl] = useState(supportsWebgl2)
  const [phone] = useState(() => window.matchMedia('(max-width: 700px)').matches)

  useEffect(() => {
    const node = host.current
    if (!node) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setNear(true); observer.disconnect() }
    }, { rootMargin: '600px' })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const list = <ul className="shot-gallery-list">
    {items.map((item) => <li key={item.src}><img src={item.src} alt={item.alt ?? item.title ?? ''} loading="lazy" width={1100} height={525} /><span>{item.title}</span></li>)}
  </ul>

  return <div ref={host} className="shot-carousel">
    {near && webgl && <ErrorBoundary fallback={list}><Suspense fallback={null}>
      <FlexCarousel items={items} preset="ribbon" intro="rise" cardHeight={phone ? 0.37 : 0.56} gap={phone ? 12 : 16} radius={phone ? 8 : 10} squeeze={phone ? 0.04 : 0.1} bend={phone ? 0.05 : 0.14} reach={phone ? 0.3 : 0.22} dispersion={0} liquid={0} focusOnClick captions />
    </Suspense></ErrorBoundary>}
    {near && !webgl && list}
  </div>
}
