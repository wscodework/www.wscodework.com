import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { site } from '../../content/site'
import { DeferredMount } from '../DeferredMount'
import { AdaptiveCubeField } from '../AdaptiveCubeField'

export function AboutSection() {
  return <section id="about" className="about-section section-space" aria-labelledby="about-title">
    <div className="about-background" aria-hidden="true">
      <DeferredMount unmountWhenHidden fallback={<div className="cube-lite"><div className="cube-lite-wave" /></div>}>
        <AdaptiveCubeField />
      </DeferredMount>
    </div>
    <div className="shell about-layout">
      <motion.div className="about-copy" initial={{ opacity: 0, x: -32 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: .3 }} transition={{ duration: .7 }}>
        <h2 id="about-title">{site.about.title}</h2>
        <p>{site.about.description}</p>
        <p className="about-note">{site.about.note}</p>
        <ul className="about-founders" aria-label="Founders">
          {site.team.founders.map((person) => <li key={person.name}><strong>{person.name}</strong><span>{person.role}</span></li>)}
        </ul>
        <Link className="text-link" to="/about">{site.team.link} <ArrowUpRight size={18} /></Link>
      </motion.div>
    </div>
  </section>
}
