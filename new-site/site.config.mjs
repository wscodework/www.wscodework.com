// One place that decides the public address of the site.
// Set SITE_URL when building (for example https://www.wscodework.com once that domain points at Vercel).
export const SITE_URL = (process.env.SITE_URL || 'https://wscodework.vercel.app').replace(/\/+$/, '')
