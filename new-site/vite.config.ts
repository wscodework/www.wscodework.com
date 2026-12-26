import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import { fileURLToPath } from 'node:url'
import { SITE_URL } from './site.config.mjs'

// https://vite.dev/config/
export default defineConfig({
  define: { __SITE_URL__: JSON.stringify(SITE_URL) },
  plugins: [react(), tailwindcss(), { name: 'site-url', transformIndexHtml: (html: string) => html.replaceAll('__SITE_URL__', SITE_URL) }],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
})
