import { useMemo, useState } from 'react'
import { GooeyInput } from './ui/gooey-input'
import { projects } from '../content/projects'
import { site } from '../content/site'
import { usePageTransition } from '../lib/page-transition'
import { scrollToTarget } from '../lib/smooth-scroll'

type Result = { kind: string; title: string; href: string }

const entries: (Result & { text: string })[] = [
  ...projects.map((p) => ({ kind: 'Case study', title: p.name, href: '/work/' + p.slug, text: `${p.name} ${p.category} ${p.summary}`.toLowerCase() })),
  ...site.services.items.map((s) => ({ kind: 'Service', title: s.title, href: '/#services', text: `${s.title} ${s.description}`.toLowerCase() })),
  ...site.process.steps.map((s) => ({ kind: 'Process', title: s.title, href: '/#process', text: `${s.title} ${s.text}`.toLowerCase() })),
  ...site.faq.map((f) => ({ kind: 'FAQ', title: f.question, href: '/#faq', text: `${f.question} ${f.answer}`.toLowerCase() })),
  { kind: 'Page', title: 'Contact the studio', href: '/contact', text: 'contact email enquiry project talk quote' },
]

export function HeaderSearch() {
  const go = usePageTransition()
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [resetKey, setResetKey] = useState(0)
  const term = query.trim().toLowerCase()
  const results = useMemo<Result[]>(() => {
    if (!term) return []
    return entries.filter((e) => e.text.includes(term)).sort((a, b) => Number(b.title.toLowerCase().includes(term)) - Number(a.title.toLowerCase().includes(term))).slice(0, 6)
  }, [term])

  const choose = (href: string) => {
    setQuery('')
    setOpen(false)
    setResetKey((key) => key + 1)
    const hash = href.startsWith('/#') ? href.slice(1) : ''
    if (hash && window.location.pathname === '/') { const el = document.querySelector<HTMLElement>(hash); if (el) scrollToTarget(el) }
    else go(href)
  }

  return <div className="header-search" role="search" onKeyDown={(event) => {
    if (event.key === 'Enter' && results[0]) { event.preventDefault(); choose(results[0].href) }
    if (event.key === 'Escape') (document.activeElement as HTMLElement | null)?.blur()
  }}>
    <GooeyInput key={resetKey} placeholder="Search..." collapsedWidth={128} expandedWidth={220} expandedOffset={50} onValueChange={setQuery} onOpenChange={setOpen} />
    {open && term && <ul className="search-results" aria-label="Search results">
      {results.length ? results.map((r) => <li key={r.kind + r.title}><button type="button" onClick={() => choose(r.href)}><small>{r.kind}</small><span>{r.title}</span></button></li>) : <li className="search-empty">No matches. Try a service or project name.</li>}
    </ul>}
  </div>
}
