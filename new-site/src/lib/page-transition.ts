import { createContext, useContext } from 'react'

// Navigate to an internal path with the curtain animation. Falls back to a normal page load without a provider.
export const PageTransitionContext = createContext<(to: string) => void>((to) => window.location.assign(to))
export const usePageTransition = () => useContext(PageTransitionContext)
