import { useRef, type MouseEvent } from 'react'
import { Link } from 'react-router-dom'
import { motion, useMotionValue, useSpring } from 'motion/react'
import { ArrowUp, ArrowUpRight, Mail, MapPin } from 'lucide-react'
import { BrandMark } from './BrandMark'
import { site } from '../content/site'
import { scrollToTarget } from '../lib/smooth-scroll'
import { HyperspeedBackdrop } from './HyperspeedBackdrop'
import './studio-footer.css'

const ease = [0.2, 0.8, 0.2, 1] as const
const headline = site.contact.title.split(' ')
const marquee = site.services.items.map((item) => item.title)
const year = new Date().getFullYear()

/** Pulls the button slightly toward the pointer, then lets it settle back. */
function MagneticLink({ to, children }: { to: string; children: React.ReactNode }) {
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 18, mass: 0.6 })
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 18, mass: 0.6 })
  const ref = useRef<HTMLDivElement>(null)
  const move = (event: MouseEvent) => {
    const box = ref.current?.getBoundingClientRect()
    if (!box) return
    x.set((event.clientX - (box.left + box.width / 2)) * 0.28)
    y.set((event.clientY - (box.top + box.height / 2)) * 0.4)
  }
  const leave = () => { x.set(0); y.set(0) }
  return <div ref={ref} className="sf-magnet" onMouseMove={move} onMouseLeave={leave}>
    <motion.div style={{ x, y }}>
      <Link className="sf-cta" to={to}>
        <span className="sf-cta-label">{children}</span>
        <span className="sf-cta-icon"><ArrowUpRight size={20} /></span>
      </Link>
    </motion.div>
  </div>
}

export function StudioFooter({ forceWebgl = false }: { forceWebgl?: boolean }) {
  const root = useRef<HTMLElement>(null)
  const track = (event: MouseEvent<HTMLElement>) => {
    const box = event.currentTarget.getBoundingClientRect()
    root.current?.style.setProperty('--mx', event.clientX - box.left + 'px')
    root.current?.style.setProperty('--my', event.clientY - box.top + 'px')
  }

  return <footer className="sf" id="footer" ref={root} onMouseMove={track}>
    <div className="sf-bg" aria-hidden="true">
      <span className="sf-blob sf-blob--a" />
      <span className="sf-blob sf-blob--b" />
      <span className="sf-dots" />
      <span className="sf-glow" />
    </div>

    <div className="sf-stage">
      <HyperspeedBackdrop force={forceWebgl} />
    </div>

    <div className="shell sf-inner">
      <div className="sf-top">
        <motion.h2 className="sf-title" aria-label={site.contact.title} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }} transition={{ staggerChildren: 0.07 }}>
          {headline.map((word, index) => <span className="sf-word" aria-hidden="true" key={index}>
            <motion.span className={index >= headline.length - 3 ? 'sf-grad' : undefined} variants={{ hidden: { y: '110%' }, show: { y: 0, transition: { duration: 0.8, ease } } }}>{word}</motion.span>
          </span>)}
        </motion.h2>
        <motion.div className="sf-lead" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.7, delay: 0.45, ease }}>
          <p>{site.contact.description}</p>
          <MagneticLink to="/contact">{site.contact.button}</MagneticLink>
        </motion.div>
      </div>

      <div className="sf-marquee" aria-hidden="true">
        <div className="sf-marquee-track">
          {[0, 1].map((copy) => <div className="sf-marquee-set" key={copy}>
            {[...marquee, ...marquee].map((label, index) => <span key={index}><i />{label}</span>)}
          </div>)}
        </div>
      </div>

      <motion.div className="sf-cols" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.7, ease }}>
        <div className="sf-brand">
          <Link to="/" className="brand" aria-label="WSCodeWork home"><BrandMark className="brand-symbol" /><span>WSCodeWork<span className="brand-dot">.</span></span></Link>
          <p>{site.footer.blurb}</p>
        </div>
        <nav aria-label="Footer navigation">
          <h3>{site.footer.explore}</h3>
          <ul>
            {site.navigation.map(([label, href]) => <li key={label}><a className="sf-link" href={'/' + href}><span>{label}</span><ArrowUpRight size={15} /></a></li>)}
            <li><Link className="sf-link" to="/about"><span>About the founders</span><ArrowUpRight size={15} /></Link></li>
            <li><Link className="sf-link" to="/contact"><span>Contact</span><ArrowUpRight size={15} /></Link></li>
            <li><Link className="sf-link" to="/review"><span>Leave a review</span><ArrowUpRight size={15} /></Link></li>
          </ul>
        </nav>
        <div>
          <h3>{site.footer.studio}</h3>
          <ul>
            <li><a className="sf-link" href={'mailto:' + site.email}><Mail size={16} /><span>{site.email}</span></a></li>
            <li className="sf-static"><MapPin size={16} /><span>{site.location}</span></li>
          </ul>
        </div>
      </motion.div>
    </div>

    <motion.div className="sf-mark" aria-hidden="true" initial={{ y: '45%', opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true, margin: '0px 0px -10% 0px' }} transition={{ duration: 1.1, ease }}>
      <span>WSCodeWork</span>
    </motion.div>

    <div className="shell sf-bottom">
      <span>© {year} WSCodeWork</span>
      <Link className="sf-legal" to="/privacy">Privacy policy</Link>
      <button type="button" className="sf-top-btn" onClick={() => scrollToTarget(0)}>{site.footer.top}<span><ArrowUp size={16} /></span></button>
    </div>
  </footer>
}
