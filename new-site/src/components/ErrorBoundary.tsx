import { Component, type ReactNode } from 'react'

/** Keeps one broken or failed-to-load piece from blanking the whole page. */
export class ErrorBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch(error: unknown) {
    console.error('A part of the page failed to load', error)
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

export function ReloadNotice() {
  return <main className="shell inner-page"><h1>Something did not load.</h1><p>Please reload the page. If it keeps happening, email us and we will look into it.</p><button className="button button-primary" type="button" onClick={() => window.location.reload()}>Reload page</button></main>
}
