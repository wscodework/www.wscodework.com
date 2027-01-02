import { ErrorBoundary, ReloadNotice } from './components/ErrorBoundary'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { MotionConfig } from 'motion/react'
import { lazy, Suspense, useEffect } from 'react'
import { PageTransition } from './components/PageTransition'
import { SiteHeader } from './components/SiteHeader'
import { WhatsAppButton } from './components/WhatsAppButton'
import { ScrollIndicator } from './components/ScrollIndicator'
import { HomePage } from './pages/HomePage'
import AuroraBackgroundDemo from './components/aurora-background-demo'
const ProjectPage = lazy(() => import('./pages/ProjectPage').then((m) => ({ default: m.ProjectPage })))
const ReviewPage = lazy(() => import('./pages/ReviewPage').then((m) => ({ default: m.ReviewPage })))
const AdminPage = lazy(() => import('./pages/AdminPage').then((m) => ({ default: m.AdminPage })))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })))
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })))
const PrivacyPage = lazy(() => import('./pages/PrivacyPage').then((m) => ({ default: m.PrivacyPage })))
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })))
const StudioFooter = lazy(() => import('./components/StudioFooter').then((m) => ({ default: m.StudioFooter })))
const ThreeDMarqueeDemo = lazy(() => import('./components/3d-marquee-demo'))
import { scrollToTarget, startSmoothScroll } from './lib/smooth-scroll'
import './App.css'

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) window.requestAnimationFrame(() => { const el = document.querySelector<HTMLElement>(hash); if (el) scrollToTarget(el) })
    else scrollToTarget(0, true)
  }, [pathname, hash])
  return null
}

function SiteRoutes() {
  const { pathname } = useLocation()
  useEffect(() => startSmoothScroll(), [])
  if (pathname === '/aurora-demo') return <AuroraBackgroundDemo />
  if (pathname === '/marquee-demo') return <Suspense fallback={null}><ThreeDMarqueeDemo /></Suspense>
  return <>
    <ScrollToTop />
    <SiteHeader />
    <ErrorBoundary fallback={<ReloadNotice />}><Suspense fallback={null}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/work/:slug" element={<ProjectPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/review" element={<ReviewPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense></ErrorBoundary>
    <ErrorBoundary fallback={null}><Suspense fallback={<div className="footer-fallback" aria-hidden="true" />}><StudioFooter /></Suspense></ErrorBoundary>
    <WhatsAppButton />
    <ScrollIndicator />
  </>
}

export default function App() {
  return <MotionConfig reducedMotion="user"><BrowserRouter><PageTransition><SiteRoutes /></PageTransition></BrowserRouter></MotionConfig>
}




