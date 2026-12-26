import { useEffect, useRef, useState } from 'react'
export function DeferredMount({ children, fallback = null, unmountWhenHidden = false }: { children: React.ReactNode; fallback?: React.ReactNode; unmountWhenHidden?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true)
        if (!unmountWhenHidden) observer.disconnect()
      } else if (unmountWhenHidden) {
        setVisible(false)
      }
    }, { rootMargin: unmountWhenHidden ? '500px' : '450px' })
    observer.observe(node)
    return () => observer.disconnect()
  }, [unmountWhenHidden])
  return <div ref={ref} className="deferred-mount">{visible ? children : fallback}</div>
}

