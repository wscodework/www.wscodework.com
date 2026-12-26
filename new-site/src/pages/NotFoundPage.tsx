import { Link } from 'react-router-dom'
import { usePageMeta } from '../lib/seo'
import { notFoundSeo } from '../content/seo'

export function NotFoundPage() {
  usePageMeta(notFoundSeo)
  return <main className="shell inner-page"><h1>This page does not exist.</h1><p>The link may be old or mistyped.</p><Link className="back-link" to="/">Back to home</Link></main>
}
