import { useLocation } from 'react-router-dom'
import { site } from '../content/site'

const message = 'Hello WSCodeWork, I would like to talk about a project.'

/** Floating chat button on the right edge. Opens WhatsApp with a short pre-filled message. */
export function WhatsAppButton() {
  const { pathname } = useLocation()
  if (pathname.startsWith('/admin')) return null
  return <a className="wa-button" href={site.whatsapp + '?text=' + encodeURIComponent(message)} target="_blank" rel="noopener noreferrer" aria-label="Chat with WSCodeWork on WhatsApp">
    <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true" focusable="false"><path fill="currentColor" d="M16.04 3C9.4 3 4.02 8.37 4.02 15c0 2.12.55 4.18 1.6 6L4 29l8.17-1.58A12.02 12.02 0 0 0 16.04 27C22.67 27 28.05 21.63 28.05 15S22.67 3 16.04 3Zm0 21.98c-1.8 0-3.56-.49-5.1-1.4l-.37-.22-4.85.94.99-4.72-.24-.39A9.96 9.96 0 0 1 6.04 15c0-5.5 4.49-9.98 10-9.98S26.05 9.5 26.05 15s-4.5 9.98-10.01 9.98Zm5.47-7.47c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.5a9.1 9.1 0 0 1-1.68-2.08c-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.47 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z" /></svg>
    <span className="wa-label">Chat on WhatsApp</span>
  </a>
}
