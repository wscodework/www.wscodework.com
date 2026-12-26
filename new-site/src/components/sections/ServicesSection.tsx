import { ArrowUpRight } from 'lucide-react'
import { motion } from 'motion/react'
import { CardSpotlight } from '../ui/card-spotlight'
import { site } from '../../content/site'

export function ServicesSection() {
  return <section id="services" className="services-section section-space" aria-labelledby="services-title">
    <div className="shell">
      <div className="section-heading"><h2 id="services-title">{site.services.title}</h2></div>
      <div className="mt-14 grid gap-5 md:grid-cols-3">
        {site.services.items.map((item, index) => <motion.article key={item.number} className="h-full" initial={{ opacity: 0.4, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.55, delay: index * 0.08 }}>
          <CardSpotlight color="#12384f" dotColors={[[125, 211, 252], [165, 180, 252]]} className="flex h-full min-h-[340px] flex-col rounded-2xl border-[#1d4e6b] bg-[#0b2638] p-8">
            <div className="relative z-20 flex items-start justify-between">
              <span className="text-sm font-semibold text-[#7dd3fc]">{item.number}</span>
              <ArrowUpRight size={22} className="text-white/70" aria-hidden="true" />
            </div>
            <h3 className="relative z-20 mt-10! text-[1.7rem] leading-tight font-bold tracking-[-0.028em] text-white">{item.title}</h3>
            <p className="relative z-20 mt-3! text-[.95rem] leading-relaxed text-[#c9d9e2]">{item.description}</p>
            <p className="relative z-20 mt-auto! border-t border-white/10 pt-5 text-[.8rem] text-[#8fb0c2]">{item.detail}</p>
          </CardSpotlight>
        </motion.article>)}
      </div>
    </div>
  </section>
}
