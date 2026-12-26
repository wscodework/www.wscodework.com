import { motion } from 'motion/react'
import { CometCard } from '../ui/comet-card'
import { site } from '../../content/site'

export function ProcessSection() {
  return <section id="process" className="process-section section-space" aria-labelledby="process-title">
    <div className="shell">
      <div className="section-heading"><h2 id="process-title">{site.process.title}</h2></div>
      <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {site.process.steps.map((step, index) => <motion.div key={step.number} className="h-full" initial={{ opacity: 0, y: 34 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.6, delay: index * 0.08 }}>
          <CometCard rotateDepth={12} translateDepth={10} className="h-full">
            <article className="flex min-h-[320px] flex-col rounded-2xl border border-[#1d4e6b] bg-[#0b2638] p-7">
              <span className="text-sm font-semibold text-[#7dd3fc]">{step.number}</span>
              <div className="mt-14! h-px w-full bg-gradient-to-r from-[#7dd3fc] to-transparent" />
              <h3 className="mt-8! text-[1.7rem] leading-tight font-bold tracking-[-0.028em] text-white">{step.title}</h3>
              <p className="mt-3! text-[.92rem] leading-relaxed text-[#c9d9e2]">{step.text}</p>
            </article>
          </CometCard>
        </motion.div>)}
      </div>
    </div>
  </section>
}
