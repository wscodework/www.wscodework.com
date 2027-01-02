import { Link } from 'react-router-dom'
import { motion, type Variants } from 'motion/react'
import { ArrowUpRight, MapPin } from 'lucide-react'
import { site } from '../content/site'
import { usePageMeta } from '../lib/seo'
import { aboutSeo } from '../content/seo'

const ease = [0.22, 1, 0.36, 1] as const
const rise: Variants = { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } } }
const group: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } }
const view = { once: true, amount: 0.25 } as const

const initials = (name: string) => name.split(' ').filter((_, i, all) => i === 0 || i === all.length - 1).map((part) => part[0]).join('')

export function AboutPage() {
  const copy = site.aboutPage
  usePageMeta(aboutSeo)
  return <main className="ap">
    <section className="ap-hero" aria-labelledby="ap-title">
      <div className="ap-orbs" aria-hidden="true"><i /><i /><i /></div>
      <motion.div className="shell ap-hero-inner" variants={group} initial="hidden" animate="show">
        <motion.p className="ap-eyebrow" variants={rise}>{copy.eyebrow}</motion.p>
        <motion.h1 id="ap-title" variants={rise}>{copy.title}</motion.h1>
        <motion.p className="ap-lead" variants={rise}>{copy.intro}</motion.p>
        <motion.dl className="ap-facts" variants={rise}>
          {copy.facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </motion.dl>
      </motion.div>
    </section>

    <section className="ap-section" aria-labelledby="ap-founders">
      <div className="shell">
        <motion.div className="ap-head" variants={rise} initial="hidden" whileInView="show" viewport={view}>
          <p className="ap-eyebrow">{copy.foundersEyebrow}</p>
          <h2 id="ap-founders">{site.team.title}</h2>
          <p>{site.team.description}</p>
        </motion.div>
        <motion.ul className="ap-founders" variants={group} initial="hidden" whileInView="show" viewport={view}>
          {site.team.founders.map((person) => <motion.li key={person.name} variants={rise} whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 260, damping: 22 }}>
            <span className="ap-monogram" aria-hidden="true">{initials(person.name)}</span>
            <div>
              <h3>{person.name}</h3>
              <p>{person.role}, {site.name}</p>
            </div>
          </motion.li>)}
        </motion.ul>
      </div>
    </section>

    <section className="ap-section ap-tint" aria-labelledby="ap-what">
      <div className="shell">
        <motion.div className="ap-head" variants={rise} initial="hidden" whileInView="show" viewport={view}>
          <p className="ap-eyebrow">{copy.servicesEyebrow}</p>
          <h2 id="ap-what">{copy.servicesTitle}</h2>
          <p>{copy.servicesLead}</p>
        </motion.div>
        <motion.ul className="ap-cards" variants={group} initial="hidden" whileInView="show" viewport={view}>
          {site.services.items.map((item) => <motion.li key={item.title} variants={rise} whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 260, damping: 22 }}>
            <span className="ap-num">{item.number}</span>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <small>{item.detail}</small>
          </motion.li>)}
        </motion.ul>
      </div>
    </section>

    <section className="ap-section" aria-labelledby="ap-how">
      <div className="shell">
        <motion.div className="ap-head" variants={rise} initial="hidden" whileInView="show" viewport={view}>
          <p className="ap-eyebrow">{copy.howEyebrow}</p>
          <h2 id="ap-how">{copy.howTitle}</h2>
          <p>{copy.howLead}</p>
        </motion.div>
        <ol className="ap-steps">
          <motion.span className="ap-line" aria-hidden="true" initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 1.4, ease }} />
          {site.process.steps.map((step) => <motion.li key={step.number} initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={view} transition={{ duration: 0.6, ease }}>
            <span className="ap-dot">{step.number}</span>
            <div><h3>{step.title}</h3><p>{step.text}</p></div>
          </motion.li>)}
        </ol>
      </div>
    </section>

    <section className="ap-section ap-where" aria-labelledby="ap-where">
      <div className="shell">
        <motion.div className="ap-place" variants={rise} initial="hidden" whileInView="show" viewport={view}>
          <span className="ap-pin" aria-hidden="true"><MapPin size={26} /></span>
          <div>
            <h2 id="ap-where">{copy.whereTitle}</h2>
            <p>{copy.where}</p>
          </div>
        </motion.div>
      </div>
    </section>

    <section className="ap-cta" aria-labelledby="ap-contact">
      <div className="shell">
        <motion.div variants={group} initial="hidden" whileInView="show" viewport={view}>
          <motion.h2 id="ap-contact" variants={rise}>{copy.contactTitle}</motion.h2>
          <motion.p variants={rise}>{copy.contact}</motion.p>
          <motion.div className="ap-cta-actions" variants={rise}>
            <a className="ap-button" href={'mailto:' + site.email}>{copy.contactButton} <ArrowUpRight size={18} /></a>
            <Link className="ap-link" to="/contact">{copy.contactLink} <ArrowUpRight size={18} /></Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  </main>
}
