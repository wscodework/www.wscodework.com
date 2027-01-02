import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import { fileURLToPath } from 'node:url'
import { SITE_URL, GOOGLE_SITE_VERIFICATION, BING_SITE_VERIFICATION } from './site.config.mjs'

// https://vite.dev/config/
export default defineConfig({
  define: { __SITE_URL__: JSON.stringify(SITE_URL) },
  plugins: [react(), tailwindcss(), { name: 'site-url', transformIndexHtml: (html: string) => html.replaceAll('__SITE_URL__', SITE_URL).replace('<!--verification-->', [GOOGLE_SITE_VERIFICATION && `<meta name="google-site-verification" content="${GOOGLE_SITE_VERIFICATION}" />`, BING_SITE_VERIFICATION && `<meta name="msvalidate.01" content="${BING_SITE_VERIFICATION}" />`].filter(Boolean).join('\n    ')) }],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
})
