import { lazy, Suspense } from 'react'
import { HeroSection } from '../components/sections/HeroSection'
import { IntroSection } from '../components/sections/IntroSection'
import { usePageMeta } from '../lib/seo'
import { ErrorBoundary } from '../components/ErrorBoundary'
import { homeSeo } from '../content/seo'

const HomeRest = lazy(() => import('./HomeRest'))

export function HomePage() {
  usePageMeta(homeSeo)
  return <div className="home-page"><HeroSection /><IntroSection /><ErrorBoundary fallback={null}><Suspense fallback={<div className="home-rest-fallback" aria-hidden="true" />}><HomeRest /></Suspense></ErrorBoundary></div>
}
