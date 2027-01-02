// One place that decides the public address of the site.
// Set SITE_URL when building (for example https://www.wscodework.com once that domain points at Vercel).
export const SITE_URL = (process.env.SITE_URL || 'https://wscodework.vercel.app').replace(/\/+$/, '')

// Optional search engine ownership tags. Paste the content value Google or Bing gives you, then rebuild.
export const GOOGLE_SITE_VERIFICATION = process.env.GOOGLE_SITE_VERIFICATION || ''
export const BING_SITE_VERIFICATION = process.env.BING_SITE_VERIFICATION || ''
