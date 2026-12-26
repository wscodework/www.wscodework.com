import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// A lazy chunk that fails to load (stale tab after a new deploy, flaky network) gets one automatic reload instead of a blank page.
window.addEventListener('vite:preloadError', (event) => {
  event.preventDefault()
  if (!sessionStorage.getItem('ws-chunk-reload')) {
    sessionStorage.setItem('ws-chunk-reload', '1')
    window.location.reload()
  }
})
window.setTimeout(() => sessionStorage.removeItem('ws-chunk-reload'), 15000)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// The opening animation lives in index.html so it paints before React loads.
// It plays for at least 2.1s, then waits (up to 9s) for the page, fonts and the lazy chunks to finish loading before it opens.
const boot = document.getElementById('boot')
if (boot) {
  const started = performance.now()
  const pause = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms))
  const loaded = document.readyState === 'complete'
    ? Promise.resolve()
    : new Promise<void>((resolve) => window.addEventListener('load', () => resolve(), { once: true }))
  const chunks = Promise.allSettled([
    location.pathname === '/' ? import('./pages/HomeRest') : Promise.resolve(),
    import('./components/StudioFooter'),
  ])
  const fonts = document.fonts ? document.fonts.ready.then(() => undefined) : Promise.resolve()
  Promise.race([Promise.all([loaded, chunks, fonts]).then(() => pause(350)), pause(9000)])
    .then(() => pause(Math.max(0, 2100 - (performance.now() - started))))
    .then(() => {
      boot.classList.add('go')
      window.setTimeout(() => boot.remove(), 1500)
    })
}
