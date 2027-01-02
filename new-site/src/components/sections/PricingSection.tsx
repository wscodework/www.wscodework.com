import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowUpRight, Check } from 'lucide-react'
import { pricing, pricingLive } from '../../content/pricing'
import { site } from '../../content/site'
import { currencies, detectCurrency, formatPrice, loadRates, type CurrencyCode, type Rates } from '../../lib/currency'

const fallback: Rates = { live: false, rates: { USD: 1, PKR: 280, GBP: 0.79, EUR: 0.92, AED: 3.67, SAR: 3.75, CAD: 1.36, AUD: 1.52 } }

export function PricingSection() {
  const [code, setCode] = useState<CurrencyCode>(() => (pricingLive ? detectCurrency() : 'USD'))
  const [loaded, setLoaded] = useState<Rates | null>(null)
  const rates = loaded ?? fallback

  useEffect(() => {
    if (!pricingLive) return undefined
    const controller = new AbortController()
    loadRates(controller.signal).then(setLoaded).catch(() => undefined)
    return () => controller.abort()
  }, [])

  if (!pricingLive) return null
  return <section id="pricing" className="pricing-section section-space" aria-labelledby="pricing-title">
    <div className="shell">
      <div className="pricing-head">
        <div>
          <p className="pricing-eyebrow">{pricing.eyebrow}</p>
          <h2 id="pricing-title">{pricing.title}</h2>
          <p>{pricing.lead}</p>
        </div>
        <label className="pricing-currency">
          <span>{pricing.currencyLabel}</span>
          <select value={code} onChange={(event) => setCode(event.target.value as CurrencyCode)}>
            {currencies.map((item) => <option key={item.code} value={item.code}>{item.code} · {item.name}</option>)}
          </select>
        </label>
      </div>
      <ul className="pricing-grid">
        {pricing.plans.map((plan, index) => <motion.li key={plan.name} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.55, delay: index * 0.08 }}>
          <h3>{plan.name}</h3>
          <p className="pricing-audience">{plan.audience}</p>
          <p className="pricing-price" aria-live="polite">
            {plan.priceUsd === null ? <strong>Custom</strong> : <><small>{pricing.fromLabel}</small><strong>{formatPrice(plan.priceUsd, code, rates.rates)}</strong></>}
            <span>{plan.unit}</span>
          </p>
          <ul className="pricing-includes">{plan.includes.map((item) => <li key={item}><Check size={16} aria-hidden="true" />{item}</li>)}</ul>
          <Link className="pricing-cta" to="/contact">{plan.priceUsd === null ? pricing.ctaCustom : pricing.cta} <ArrowUpRight size={16} /></Link>
        </motion.li>)}
      </ul>
      <p className="pricing-note">{pricing.note} {loaded && !loaded.live && 'Live rates could not be loaded, so these amounts are rough estimates.'} <a href="https://www.exchangerate-api.com" target="_blank" rel="noopener noreferrer">Rates by Exchange Rate API</a></p>
      <p className="pricing-alt"><a href={site.whatsapp} target="_blank" rel="noopener noreferrer">{pricing.whatsapp} <ArrowUpRight size={16} /></a></p>
    </div>
  </section>
}
