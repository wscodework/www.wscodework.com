import { useEffect } from 'react'
import type { PageSeo } from '../content/seo'

const origin = __SITE_URL__

function setMeta(selector: string, value: string) {
  document.querySelector(selector)?.setAttribute('content', value)
}

/** Updates the document head when the route changes in the browser. The same values are written into the static HTML at build time. */
export function usePageMeta({ title, description, path, noindex }: PageSeo) {
  useEffect(() => {
    const canonical = origin + (path === '/404' ? '/' : path)
    document.title = title
    setMeta('meta[name="description"]', description)
    setMeta('meta[name="robots"]', noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large')
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', canonical)
    setMeta('meta[property="og:title"]', title)
    setMeta('meta[property="og:description"]', description)
    setMeta('meta[property="og:url"]', canonical)
    setMeta('meta[name="twitter:title"]', title)
    setMeta('meta[name="twitter:description"]', description)
  }, [title, description, path, noindex])
}
