import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { site } from '../content/site'
import { usePageMeta } from '../lib/seo'
import { contactSeo } from '../content/seo'
export function ContactPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [details, setDetails] = useState('')
  usePageMeta(contactSeo)
  const send = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!name.trim() || !email.trim() || !details.trim()) return
    const subject = encodeURIComponent(`Project inquiry from ${name.trim()}`)
    const body = encodeURIComponent(`Name: ${name.trim()}\nEmail: ${email.trim()}\n\nProject:\n${details.trim()}`)
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`
  }
  return <main className="contact-page"><div className="shell contact-layout"><div className="contact-intro"><h1>{site.contact.title}</h1><p>{site.contact.description}</p><a className="contact-email" href={`mailto:${site.email}`}>{site.email}<ArrowUpRight size={18} /></a><span>{site.location}</span></div><form onSubmit={send} className="contact-form"><h2>Start with a few details.</h2><label htmlFor="contact-name">Your name</label><input id="contact-name" name="name" required autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} placeholder="Your name" /><label htmlFor="contact-email">Email address</label><input id="contact-email" name="email" type="email" required autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@company.com" /><label htmlFor="contact-details">What are you working on?</label><textarea id="contact-details" name="details" required rows={5} value={details} onChange={(event) => setDetails(event.target.value)} placeholder="Tell us what needs to change, what you have already, and any timeline you have in mind." /><button className="button button-primary" type="submit">Prepare email <ArrowUpRight size={18} /></button><small>This opens your email app with the details above.</small></form></div></main>
}


