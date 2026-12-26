import { site } from '../../content/site'
export function FaqSection() {
  return <section id="faq" className="faq-section section-space" aria-labelledby="faq-title"><div className="shell faq-layout"><div><h2 id="faq-title">Before we begin.</h2></div><div>{site.faq.map((item) => <details className="faq-item" key={item.question}><summary>{item.question}<span>+</span></summary><p>{item.answer}</p></details>)}</div></div></section>
}

