import { useEffect, useRef, useState } from 'react'
import { scrollToTarget } from '../lib/smooth-scroll'

/**
 * A short floating scrollbar on the right edge, shown instead of the browser's full-height bar on computers with a mouse.
 * The page itself still scrolls normally (keyboard, wheel, touchpad, menu links); this is a position marker you can also drag.
 */
export function ScrollIndicator() {
  const [enabled] = useState(() => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches)
  const root = useRef<HTMLDivElement>(null)
  const thumb = useRef<HTMLDivElement>(null)
  const drag = useRef<{ startY: number; startScroll: number } | null>(null)

  useEffect(() => {
    const track = root.current
    const knob = thumb.current
    if (!enabled || !track || !knob) return undefined
    let frame = 0
    let hideTimer = 0
    const metrics = () => {
      const doc = document.documentElement
      const max = Math.max(doc.scrollHeight - window.innerHeight, 0)
      const trackHeight = track.clientHeight
      const knobHeight = Math.min(Math.max(trackHeight * (window.innerHeight / Math.max(doc.scrollHeight, 1)) * 2.2, 28), trackHeight * 0.4)
      return { max, trackHeight, knobHeight }
    }
    const update = () => {
      frame = 0
      const { max, trackHeight, knobHeight } = metrics()
      track.dataset.off = max < 8 ? 'true' : 'false'
      knob.style.height = knobHeight + 'px'
      knob.style.transform = `translateY(${(max ? window.scrollY / max : 0) * (trackHeight - knobHeight)}px)`
    }
    const wake = () => {
      track.dataset.awake = 'true'
      window.clearTimeout(hideTimer)
      hideTimer = window.setTimeout(() => { if (!drag.current) track.dataset.awake = 'false' }, 1400)
      if (!frame) frame = window.requestAnimationFrame(update)
    }
    const onMove = (event: PointerEvent) => {
      if (!drag.current) return
      const { max, trackHeight, knobHeight } = metrics()
      const room = Math.max(trackHeight - knobHeight, 1)
      scrollToTarget(Math.min(Math.max(drag.current.startScroll + ((event.clientY - drag.current.startY) / room) * max, 0), max), true)
    }
    const onUp = () => { drag.current = null; wake() }
    const resize = new ResizeObserver(() => { if (!frame) frame = window.requestAnimationFrame(update) })
    resize.observe(document.documentElement)
    window.addEventListener('scroll', wake, { passive: true })
    window.addEventListener('resize', wake)
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    update()
    return () => {
      window.cancelAnimationFrame(frame)
      window.clearTimeout(hideTimer)
      resize.disconnect()
      window.removeEventListener('scroll', wake)
      window.removeEventListener('resize', wake)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
    }
  }, [enabled])

  if (!enabled) return null
  const onThumbDown = (event: React.PointerEvent) => {
    event.preventDefault()
    drag.current = { startY: event.clientY, startScroll: window.scrollY }
    if (root.current) root.current.dataset.awake = 'true'
  }
  const onTrackDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return
    const rect = event.currentTarget.getBoundingClientRect()
    const max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 0)
    scrollToTarget(((event.clientY - rect.top) / rect.height) * max)
  }
  return <div ref={root} className="scroll-indicator" data-awake="false" data-off="true" aria-hidden="true" onPointerDown={onTrackDown}>
    <div ref={thumb} className="scroll-indicator-thumb" onPointerDown={onThumbDown} />
  </div>
}
