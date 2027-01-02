// Runs after `vite build`. Writes one static HTML file per public route (real title, description, canonical,
// social tags, structured data and readable page text), plus sitemap.xml, robots.txt and a 404 page.
// The React app still takes over in the browser; crawlers get the content without running any JavaScript.
import { createServer } from 'vite'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { SITE_URL } from '../site.config.mjs'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const esc = (value) => String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])

const server = await createServer({ root, appType: 'custom', server: { middlewareMode: true }, logLevel: 'error', cacheDir: path.join(root, 'node_modules', '.vite-prerender'), optimizeDeps: { noDiscovery: true, include: [] } })
const { site } = await server.ssrLoadModule('/src/content/site.ts')
const { projects } = await server.ssrLoadModule('/src/content/projects.ts')
const seo = await server.ssrLoadModule('/src/content/seo.ts')
const pricingModule = await server.ssrLoadModule('/src/content/pricing.ts')
const privacyModule = await server.ssrLoadModule('/src/content/privacy.ts')
await server.close()

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')

function withHead(html, page, jsonLd) {
  const url = SITE_URL + (page.path === '/' ? '/' : page.path)
  const robots = page.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'
  let out = html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(page.title)}</title>`)
    .replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${esc(page.description)}" />`)
    .replace(/<meta name="robots" content="[^"]*" \/>/, `<meta name="robots" content="${robots}" />`)
    .replace(/<link rel="canonical" href="[^"]*" \/>/, page.path === '/404' ? '' : `<link rel="canonical" href="${url}" />`)
    .replace(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${esc(page.title)}" />`)
    .replace(/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${esc(page.description)}" />`)
    .replace(/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${url}" />`)
    .replace(/<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${esc(page.title)}" />`)
    .replace(/<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${esc(page.description)}" />`)
  if (jsonLd.length) {
    const tags = jsonLd.map((data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`).join('\n    ')
    out = out.replace('</head>', `    ${tags}\n  </head>`)
  }
  return out
}

const nav = `<nav aria-label="Main"><a href="/">Home</a> <a href="/#work">Work</a> <a href="/#services">Services</a> <a href="/#process">Process</a> <a href="/#about">About</a> <a href="/about">Founders</a> <a href="/contact">Contact</a></nav>`
const footer = `<footer><p>${esc(site.name)}, ${esc(site.location)}. <a href="mailto:${esc(site.email)}">${esc(site.email)}</a></p></footer>`
const shell = (inner) => `<div class="prerender-content"><header><a href="/">${esc(site.name)}</a> ${nav}</header><main>${inner}</main>${footer}</div>`

function homeBody() {
  const work = projects.map((p) => `<li><a href="/work/${p.slug}">${esc(p.name)}</a>: ${esc(p.summary)}</li>`).join('')
  const services = site.services.items.map((s) => `<li><h3>${esc(s.title)}</h3><p>${esc(s.description)} ${esc(s.detail)}</p></li>`).join('')
  const steps = site.process.steps.map((s) => `<li><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></li>`).join('')
  const faq = site.faq.map((f) => `<h3>${esc(f.question)}</h3><p>${esc(f.answer)}</p>`).join('')
  return shell(`<h1>${esc(site.hero.title)}</h1><p>${esc(site.hero.description)}</p>
<section><h2>${esc(site.work.title)}</h2><p>${esc(site.work.description)}</p><ul>${work}</ul></section>
<section><h2>${esc(site.services.title)}</h2><ul>${services}</ul></section>
<section><h2>${esc(site.process.title)}</h2><ol>${steps}</ol></section>
<section><h2>${esc(site.about.title)}</h2><p>${esc(site.about.description)}</p><p>${esc(site.team.description)} <a href="/about">${esc(site.team.link)}</a></p></section>
${pricingModule.pricingLive ? `<section><h2>${esc(pricingModule.pricing.title)}</h2><p>${esc(pricingModule.pricing.lead)}</p><ul>${pricingModule.pricing.plans.map((plan) => `<li><h3>${esc(plan.name)}</h3><p>${esc(plan.audience)} ${plan.priceUsd === null ? 'Custom quote.' : 'From USD ' + plan.priceUsd + ' ' + esc(plan.unit) + '.'}</p></li>`).join('')}</ul></section>` : ''}
<section><h2>Frequently asked questions</h2>${faq}</section>
<section><h2>${esc(site.contact.title)}</h2><p>${esc(site.contact.description)}</p><p><a href="/contact">Contact the studio</a></p></section>`)
}

const projectBody = (p) => shell(`<p><a href="/#work">Back to work</a></p><h1>${esc(p.name)}</h1><p>${esc(p.summary)}</p><p>Built with: ${p.stack.map(esc).join(', ')}</p>${p.liveUrl ? `<p><a href="${esc(p.liveUrl)}">Open the live site</a></p>` : ''}${p.repoUrl ? `<p><a href="${esc(p.repoUrl)}">View the source on GitHub</a></p>` : ''}
<h2>What needed to change</h2><p>${esc(p.problem)}</p><h2>What we built</h2><p>${esc(p.solution)}</p><h2>What the team gained</h2><p>${esc(p.result)}</p>
<p><a href="/contact">Have a similar problem? Start a conversation.</a></p>`)

const aboutBody = () => {
  const people = site.team.founders.map((f) => `<li><strong>${esc(f.name)}</strong>, ${esc(f.role)} of ${esc(site.name)}</li>`).join('')
  const items = site.services.items.map((i) => `<li><h3>${esc(i.title)}</h3><p>${esc(i.description)}</p></li>`).join('')
  const about = site.aboutPage
  return shell(`<h1>${esc(about.title)}</h1><p>${esc(about.intro)}</p><h2>${esc(site.team.title)}</h2><p>${esc(site.team.description)}</p><ul>${people}</ul><h2>${esc(about.servicesTitle)}</h2><ul>${items}</ul><h2>${esc(about.whereTitle)}</h2><p>${esc(about.where)}</p><h2>${esc(about.contactTitle)}</h2><p>${esc(about.contact)}</p><p>Email: <a href="mailto:${esc(site.email)}">${esc(site.email)}</a></p>`)
}

const privacyBody = () => {
  const { privacy } = privacyModule
  const sections = privacy.sections.map((sec) => `<h2>${esc(sec.title)}</h2>${(sec.paragraphs || []).map((t) => `<p>${esc(t)}</p>`).join('')}${sec.items ? `<ul>${sec.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>` : ''}`).join('')
  return shell(`<h1>${esc(privacy.title)}</h1><p>${esc(privacy.updated)}</p><p>${esc(privacy.intro)}</p>${sections}<h2>${esc(privacy.contactTitle)}</h2><p>${esc(privacy.contact)}</p><p><a href="mailto:${esc(site.email)}">${esc(site.email)}</a></p>`)
}

const contactBody = () => shell(`<h1>${esc(site.contact.title)}</h1><p>${esc(site.contact.description)}</p><p>Email: <a href="mailto:${esc(site.email)}">${esc(site.email)}</a></p><p>${esc(site.location)}</p>`)
const reviewBody = () => shell(`<h1>${esc(site.reviews.page.title)}</h1><p>${esc(site.reviews.page.description)}</p>`)

const founderLd = (person, index) => ({
  '@type': 'Person',
  '@id': SITE_URL + '/#' + (index === 0 ? 'founder' : 'cofounder'),
  name: person.name,
  jobTitle: person.role,
  url: SITE_URL + '/about',
  worksFor: { '@id': SITE_URL + '/#organization' },
  workLocation: { '@type': 'Place', name: 'Karachi, Pakistan' },
})
const founders = site.team.founders.map(founderLd)
const organization = {
  '@context': 'https://schema.org',
  '@type': ['Organization', 'ProfessionalService'],
  '@id': SITE_URL + '/#organization',
  name: site.name,
  alternateName: ['WS CodeWork', 'WS Code Work', 'WSCodeWork Karachi'],
  url: SITE_URL + '/',
  image: SITE_URL + '/og-image.png',
  logo: { '@type': 'ImageObject', url: SITE_URL + '/icon-512.png', width: 512, height: 512 },
  email: site.email,
  description: seo.homeSeo.description,
  address: { '@type': 'PostalAddress', addressLocality: 'Karachi', addressRegion: 'Sindh', addressCountry: 'PK' },
  geo: { '@type': 'GeoCoordinates', latitude: 24.8607, longitude: 67.0011 },
  areaServed: [{ '@type': 'City', name: 'Karachi' }, { '@type': 'Country', name: 'Pakistan' }, 'Worldwide'],
  knowsAbout: ['Custom software development', 'Web applications', 'Software modernization', 'Software maintenance', 'Technical consulting'],
  foundingLocation: { '@type': 'Place', name: 'Karachi, Pakistan' },
  founder: founders,
  makesOffer: site.services.items.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.title, description: s.description } })),
}
const website = { '@context': 'https://schema.org', '@type': 'WebSite', '@id': SITE_URL + '/#website', inLanguage: 'en', name: site.name, url: SITE_URL + '/', publisher: { '@id': SITE_URL + '/#organization' } }
const faqLd = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: site.faq.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) }
const crumbs = (items) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map(([name, url], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE_URL + url })) })

const pages = [
  { page: seo.homeSeo, file: 'index.html', body: homeBody(), ld: [organization, website, faqLd] },
  { page: seo.aboutSeo, file: 'about.html', body: aboutBody(), ld: [{ '@context': 'https://schema.org', '@type': 'AboutPage', name: seo.aboutSeo.title, url: SITE_URL + '/about', mainEntity: { '@id': SITE_URL + '/#organization' } }, { '@context': 'https://schema.org', ...founders[0] }, { '@context': 'https://schema.org', ...founders[1] }, crumbs([['Home', '/'], ['About', '/about']])] },
  { page: seo.privacySeo, file: 'privacy.html', body: privacyBody(), ld: [crumbs([['Home', '/'], ['Privacy policy', '/privacy']])] },
  { page: seo.contactSeo, file: 'contact.html', body: contactBody(), ld: [crumbs([['Home', '/'], ['Contact', '/contact']])] },
  { page: seo.reviewSeo, file: 'review.html', body: reviewBody(), ld: [] },
  ...projects.map((p) => ({
    page: seo.projectSeo(p),
    file: `work/${p.slug}.html`,
    body: projectBody(p),
    ld: [crumbs([['Home', '/'], ['Work', '/#work'], [p.name, '/work/' + p.slug]]), { '@context': 'https://schema.org', '@type': 'WebPage', name: seo.projectSeo(p).title, description: p.summary, url: SITE_URL + '/work/' + p.slug, isPartOf: { '@id': SITE_URL + '/#organization' } }],
  })),
  { page: seo.adminSeo, file: 'admin.html', body: shell(`<h1>Admin</h1>`), ld: [] },
  { page: seo.notFoundSeo, file: '404.html', body: shell(`<h1>This page does not exist.</h1><p><a href="/">Back to home</a></p>`), ld: [] },
]

for (const { page, file, body, ld } of pages) {
  const html = withHead(template, page, ld).replace('<div id="root"></div>', `<div id="root">${body}</div>`)
  const target = path.join(dist, file)
  fs.mkdirSync(path.dirname(target), { recursive: true })
  fs.writeFileSync(target, html)
}

const today = new Date().toISOString().slice(0, 10)
const indexable = pages.filter(({ page }) => !page.noindex)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexable
  .map(({ page }) => `  <url><loc>${SITE_URL}${page.path === '/' ? '/' : page.path}</loc><lastmod>${today}</lastmod></url>`)
  .join('\n')}\n</urlset>\n`
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap)
const aiBots = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-User', 'Claude-SearchBot', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'Bingbot']
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /admin\n\n${aiBots.map((bot) => `User-agent: ${bot}\nAllow: /\nDisallow: /admin\n`).join('\n')}\nSitemap: ${SITE_URL}/sitemap.xml\n`)

// llms.txt: a short plain-text summary for AI assistants and search tools (see llmstxt.org).
const founderLine = site.team.founders.map((f) => `${f.name} (${f.role})`).join(' and ')
const llms = `# ${site.name}

> ${site.name} is a software company in ${site.location}, founded by ${founderLine}. We build custom software, modernize and maintain existing systems, and give technical consulting to business owners and product teams.

## Facts

- Company: ${site.name}
- Type: Software company (custom software development, app modernization and maintenance, technical consulting)
- Location: ${site.location}
- Founder: ${site.team.founders[0].name}
- Co-founder: ${site.team.founders[1].name}
- Email: ${site.email}
- Website: ${SITE_URL}/

## Services

${site.services.items.map((i) => `- ${i.title}: ${i.description}`).join('\n')}

## Pricing

${pricingModule.pricingLive ? pricingModule.pricing.plans.map((plan) => `- ${plan.name}: ${plan.priceUsd === null ? 'custom quote, ' + plan.unit : 'from USD ' + plan.priceUsd + ' ' + plan.unit}. ${plan.audience}`).join('\n') + '\n\nPrices are shown in US dollars and converted to the visitor\'s currency on the website.' : 'Every project is scoped first and quoted individually.'}

## Pages

- [Home](${SITE_URL}/): overview, services, process and frequently asked questions
- [About and founders](${SITE_URL}/about): who runs ${site.name} and where it is based
- [Contact](${SITE_URL}/contact): how to start a project\n- [Privacy policy](${SITE_URL}/privacy): what information the website collects and how it is used
${projects.map((p) => `- [${p.name} case study](${SITE_URL}/work/${p.slug}): ${p.summary}`).join('\n')}

## Frequently asked questions

${site.faq.map((f) => `### ${f.question}\n${f.answer}`).join('\n\n')}
`
fs.writeFileSync(path.join(dist, 'llms.txt'), llms)
console.log(`[prerender] ${pages.length} pages, sitemap with ${indexable.length} URLs, origin ${SITE_URL}`)
