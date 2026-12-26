import { useRef } from 'react'
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'

/**
 * A screenshot shown as a rounded 3D card floating in front of a dark screen.
 * It leans toward the pointer and catches a soft highlight; on touch and reduced motion it stays at rest.
 */
export function TiltShot({ src, alt, width = 1366, height = 652 }: { src: string; alt: string; width?: number; height?: number }) {
  const reduce = useReducedMotion()
  const stage = useRef<HTMLDivElement>(null)
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const sx = useSpring(px, { stiffness: 120, damping: 18, mass: 0.6 })
  const sy = useSpring(py, { stiffness: 120, damping: 18, mass: 0.6 })
  const rotateY = useTransform(sx, [-0.5, 0.5], [-7, 7])
  const rotateX = useTransform(sy, [-0.5, 0.5], [5, -5])
  const screenY = useTransform(sx, [-0.5, 0.5], [-14, 14])
  const glare = useMotionTemplate`radial-gradient(520px circle at ${useTransform(sx, [-0.5, 0.5], [15, 85])}% ${useTransform(sy, [-0.5, 0.5], [10, 90])}%, rgba(255,255,255,.26), transparent 62%)`

  const move = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || event.pointerType === 'touch' || !stage.current) return
    const box = stage.current.getBoundingClientRect()
    px.set((event.clientX - box.left) / box.width - 0.5)
    py.set((event.clientY - box.top) / box.height - 0.5)
  }
  const leave = () => { px.set(0); py.set(0) }

  return <div className="tilt-stage" ref={stage} onPointerMove={move} onPointerLeave={leave}>
    <motion.div className="tilt-screen" aria-hidden="true" style={{ x: reduce ? 0 : screenY }}>
      <img src={src} alt="" loading="lazy" decoding="async" />
    </motion.div>
    <motion.figure className="tilt-card" style={{ rotateX: reduce ? 3 : rotateX, rotateY: reduce ? -2 : rotateY }}>
      <img src={src} alt={alt} width={width} height={height} decoding="async" />
      {!reduce && <motion.span className="tilt-glare" aria-hidden="true" style={{ background: glare }} />}
    </motion.figure>
  </div>
}
