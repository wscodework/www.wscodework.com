// Adapted from the SourceStack component on React Bits (reactbits.dev):
// avatars instead of logos, review text instead of a link, lucide icons instead of an extra icon package.
import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ChevronDown, ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { Avatar } from '../Avatar'
import { findLook, isPhotoAvatar } from '../avatar-data'
import type { Review } from '../../lib/reviews'
import './review-stack.css'

type Props = {
  reviews: Review[]
  label?: string
  defaultOpen?: boolean
  iconSize?: number
  overlap?: number
  duration?: number
  width?: number
  radius?: number
  surfaceColor?: string
  color?: string
  className?: string
  style?: CSSProperties
}

export default function ReviewStack({
  reviews,
  label = 'reviews',
  defaultOpen = false,
  iconSize = 38,
  overlap = 11,
  width = 400,
  radius = 24,
  duration = 340,
  surfaceColor = '#0c2a43',
  color = '#f2f8fb',
  className = '',
  style,
}: Props) {
  const [expanded, setExpanded] = useState(defaultOpen)
  const [active, setActive] = useState(0)
  const [direction, setDirection] = useState(1)
  const ref = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const id = useId()
  const count = reviews.length
  const index = Math.max(0, Math.min(active, count - 1))
  const selected = reviews[index]
  const open = expanded && count > 0
  const limit = Math.min(3, count)
  const first = Math.max(0, Math.min(index - 1, count - limit))
  const size = Math.max(26, Math.min(iconSize, 44))
  const step = size - Math.min(size * 0.6, Math.max(0, overlap))
  const reduce = useReducedMotion()
  const time = reduce ? 0 : Math.max(duration, 0) / 1000
  const spring = time ? { type: 'spring' as const, duration: time, bounce: 0 } : { duration: 0 }
  const fade = { duration: time * 0.55 }

  const select = (next: number, dir: number, focus = false) => {
    const target = (count + next) % count
    if (target === index) return
    setDirection(dir)
    setActive(target)
    if (focus) requestAnimationFrame(() => ref.current?.querySelector<HTMLElement>('[data-review="' + target + '"]')?.focus({ preventScroll: true }))
  }

  useEffect(() => {
    if (!open) return undefined
    const node = ref.current
    if (!node) return undefined
    const outside = (event: PointerEvent) => { if (!node.contains(event.target as Node)) setExpanded(false) }
    node.ownerDocument.addEventListener('pointerdown', outside)
    return () => node.ownerDocument.removeEventListener('pointerdown', outside)
  }, [open])

  if (!selected) return null
  const closedWidth = size + step * (limit - 1)
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape' && open) {
      event.preventDefault()
      setExpanded(false)
      trigger.current?.focus()
      return
    }
    if (!open || !['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return
    event.preventDefault()
    const dir = event.key === 'ArrowRight' || event.key === 'End' ? 1 : -1
    select(event.key === 'Home' ? 0 : event.key === 'End' ? count - 1 : index + dir, dir, (event.target as HTMLElement).hasAttribute('data-review'))
  }

  return (
    <div
      ref={ref}
      className={('review-stack ' + className).trim()}
      onKeyDown={onKeyDown}
      style={{ '--rs-bg': surfaceColor, '--rs-ink': color, '--rs-size': size + 'px', '--rs-radius': radius + 'px', width: 'min(' + width + 'px, 100%)', ...style } as CSSProperties}
    >
      <motion.div
        className="review-stack__panel"
        initial={false}
        animate={{ width: open ? 'calc(100% + 0px)' : 'calc(0% + ' + (closedWidth + 150) + 'px)', borderRadius: open ? radius : Math.min(radius, (size + 20) / 2) }}
        transition={spring}
      >
        <div className="review-stack__bar">
          <button
            type="button"
            ref={trigger}
            className="review-stack__tap review-stack__toggle"
            aria-expanded={open}
            aria-controls={id}
            aria-label={open ? 'Collapse reviews' : count + ' ' + label}
            onClick={() => setExpanded(!open)}
          >
            <motion.span
              className="review-stack__label"
              aria-hidden="true"
              style={{ paddingLeft: closedWidth + 12 }}
              initial={false}
              animate={{ opacity: open ? 0 : 1, x: open ? 10 : 0 }}
              transition={{ duration: time * 0.28, delay: open ? 0 : time * 0.32 }}
            >
              {count} {label}
            </motion.span>
            <motion.span className="review-stack__collapse" initial={false} animate={{ rotate: open ? 180 : 0 }} transition={spring}>
              <ChevronDown size={17} strokeWidth={1.9} aria-hidden="true" />
            </motion.span>
          </button>
          {reviews.slice(first, first + limit).map((review, i) => {
            const n = first + i
            const chosen = n === index
            return (
              <motion.button
                type="button"
                key={review.id}
                className="review-stack__tap review-stack__mark"
                data-review={n}
                aria-label={review.name}
                aria-hidden={!open}
                disabled={!open}
                tabIndex={chosen && open ? 0 : -1}
                aria-pressed={chosen}
                style={{ zIndex: limit - i, pointerEvents: open ? 'auto' : 'none' }}
                initial={false}
                animate={{ x: i * (open ? size + 8 : step), scale: open && !chosen ? 0.9 : 1, opacity: open && !chosen ? 0.65 : 1 }}
                whileHover={!reduce && open ? { scale: 1.04, opacity: 1 } : undefined}
                whileTap={reduce ? undefined : { scale: 0.92 }}
                transition={spring}
                onClick={() => select(n, Math.sign(n - index))}
              >
                <span className="review-stack__icon" style={{ background: isPhotoAvatar(review.avatar) ? '#1b4566' : findLook(review.avatar).bg }} aria-hidden="true">
                  <Avatar id={review.avatar} size={size} />
                </span>
                <motion.span className="review-stack__active" aria-hidden="true" initial={false} animate={{ scaleX: open && chosen ? 1 : 0 }} transition={spring} />
              </motion.button>
            )
          })}
          <motion.div
            className="review-stack__navigation"
            aria-hidden={!open || count === 1}
            initial={false}
            inert={!open || count === 1}
            animate={{ opacity: open && count > 1 ? 1 : 0, x: open ? 0 : 10 }}
            transition={{ duration: time * 0.32, delay: open ? time * 0.26 : 0 }}
          >
            <button type="button" className="review-stack__tap review-stack__arrow" aria-label="Previous review" onClick={() => select(index - 1, -1)}>
              <ChevronLeft size={17} strokeWidth={1.9} aria-hidden="true" />
            </button>
            <button type="button" className="review-stack__tap review-stack__arrow" aria-label="Next review" onClick={() => select(index + 1, 1)}>
              <ChevronRight size={17} strokeWidth={1.9} aria-hidden="true" />
            </button>
          </motion.div>
        </div>
        <motion.div
          id={id}
          className="review-stack__clip"
          aria-hidden={!open}
          initial={false}
          animate={{ gridTemplateRows: open ? '1fr' : '0fr', opacity: open ? 1 : 0 }}
          transition={{ ...spring, opacity: fade }}
          inert={!open}
        >
          <div className="review-stack__body">
            <div className="review-stack__page">
              <div className="review-stack__card" aria-live="polite">
                <AnimatePresence mode="popLayout" initial={false} custom={direction}>
                  <motion.span
                    key={index}
                    className="review-stack__slide"
                    custom={direction}
                    initial={{ opacity: 0, x: reduce ? 0 : direction * 26 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit="leave"
                    variants={{ leave: (dir: number) => ({ opacity: 0, x: reduce ? 0 : -dir * 22, pointerEvents: 'none' as const, transition: { duration: time * 0.36 } }) }}
                    transition={{ ...spring, opacity: fade }}
                  >
                    <span className="review-stack__meta">
                      <span>{selected.role || 'Client'}</span>
                      <span>{index + 1} / {count}</span>
                    </span>
                    <span className="review-stack__headline">
                      {selected.name}
                      <span className="review-stack__stars" role="img" aria-label={selected.rating + ' out of 5 stars'}>
                        {[1, 2, 3, 4, 5].map((n) => <Star key={n} size={14} fill={n <= selected.rating ? 'currentColor' : 'none'} strokeWidth={1.6} />)}
                      </span>
                    </span>
                    <span className="review-stack__excerpt">{selected.comment}</span>
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}
