import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import { AuroraBackground } from '../ui/aurora-background'
import { site } from '../../content/site'

export function HeroSection() {
  return <AuroraBackground>
    <section className="hero-section hero-minimal" id="top" aria-labelledby="hero-title">
      <motion.div
        className="hero-copy"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: .3, duration: .8, ease: 'easeInOut' }}
      >
        <h1 id="hero-title">{site.hero.title}</h1>
        <p>{site.hero.description}</p>
        <Link className="hero-primary" to="/contact">{site.hero.primary}</Link>
      </motion.div>
    </section>
  </AuroraBackground>
}
