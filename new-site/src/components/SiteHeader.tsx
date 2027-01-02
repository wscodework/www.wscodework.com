import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { motion } from 'motion/react'
import { site } from '../content/site'
import { BrandMark } from './BrandMark'
import { HeaderSearch } from './HeaderSearch'

type Pill = { x: number; y: number; width: number; height: number; glide: boolean } | null

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [pill, setPill] = useState<Pill>(null)
  const [visible, setVisible] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  const home = pathname === '/'
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  // The pill glides between links; the first appearance (from hidden) jumps straight to the link and fades in.
  const show = (el: HTMLElement) => { setPill({ x: el.offsetLeft, y: el.offsetTop, width: el.offsetWidth, height: el.offsetHeight, glide: visible }); setVisible(true) }
  const hide = () => setVisible(false)
  return <header className={'site-header' + (scrolled || open ? ' is-scrolled' : '')}>
    <div className="shell header-inner">
      <Link to="/" className="brand" aria-label="WSCodeWork home" onClick={() => setOpen(false)}><BrandMark className="brand-symbol" /><span>WSCodeWork<span className="brand-dot">.</span></span></Link>
      <nav className={open ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation" onMouseLeave={hide}>
        {pill && <motion.span className="nav-pill" aria-hidden="true" initial={false}
          animate={{ x: pill.x, y: pill.y, width: pill.width, height: pill.height, opacity: visible ? 1 : 0 }}
          transition={{
            x: pill.glide ? { type: 'spring', stiffness: 170, damping: 24, mass: 0.9 } : { duration: 0 },
            y: { duration: 0 },
            width: pill.glide ? { type: 'spring', stiffness: 170, damping: 24, mass: 0.9 } : { duration: 0 },
            height: { duration: 0 },
            opacity: { duration: 0.28, ease: 'easeOut' },
          }} />}
        {site.navigation.map(([label, href]) => <a key={label} href={home ? href : '/' + href} onMouseEnter={(e) => show(e.currentTarget)} onFocus={(e) => show(e.currentTarget)} onBlur={hide} onClick={() => setOpen(false)}><span>{label}</span></a>)}
        <Link to="/contact" onClick={() => setOpen(false)} className="nav-mobile-contact">Contact</Link>
      </nav>
      <div className="header-actions">
        <HeaderSearch />
        <Link to="/contact" className="header-cta">Let's talk <ArrowUpRight size={16} /></Link>
      </div>
      <button className="menu-toggle" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={22} /> : <Menu size={22} />}</button>
    </div>
  </header>
}
