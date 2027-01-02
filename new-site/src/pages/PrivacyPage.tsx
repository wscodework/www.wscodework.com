import { motion } from 'motion/react'
import { usePageMeta } from '../lib/seo'
import { privacySeo } from '../content/seo'
import { privacy } from '../content/privacy'
import { site } from '../content/site'

export function PrivacyPage() {
  usePageMeta(privacySeo)
  return <main className="legal-page"><div className="shell legal-layout">
    <motion.header initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
      <h1>{privacy.title}</h1>
      <p className="legal-updated">{privacy.updated}</p>
      <p className="legal-intro">{privacy.intro}</p>
    </motion.header>
    <nav className="legal-toc" aria-label="On this page">
      <ol>{privacy.sections.map((section, index) => <li key={section.title}><a href={'#p' + index}>{section.title}</a></li>)}</ol>
    </nav>
    <div className="legal-body">
      {privacy.sections.map((section, index) => <motion.section key={section.title} id={'p' + index} aria-labelledby={'p' + index + '-h'} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.5 }}>
        <h2 id={'p' + index + '-h'}>{section.title}</h2>
        {section.paragraphs?.map((text) => <p key={text}>{text}</p>)}
        {section.items && <ul>{section.items.map((item) => <li key={item}>{item}</li>)}</ul>}
      </motion.section>)}
      <section aria-labelledby="p-contact">
        <h2 id="p-contact">{privacy.contactTitle}</h2>
        <p>{privacy.contact}</p>
        <p><a href={'mailto:' + site.email}>{site.email}</a><br />{site.name}, {site.location}</p>
      </section>
    </div>
  </div></main>
}
