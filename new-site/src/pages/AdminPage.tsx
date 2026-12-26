import { useEffect, useState } from 'react'
import { Check, Star, Trash2, Undo2, X } from 'lucide-react'
import { Avatar } from '../components/Avatar'
import { usePageMeta } from '../lib/seo'
import { adminSeo } from '../content/seo'
import { listReviews, loadSession, removeReview, setStatus, signIn, signOut, type AdminReview, type Session } from '../lib/adminReviews'

type Tab = 'pending' | 'approved' | 'rejected'
const TABS: Tab[] = ['pending', 'approved', 'rejected']

export function AdminPage() {
  usePageMeta(adminSeo)
  const [session, setSession] = useState<Session | null>(loadSession)
  const [reviews, setReviews] = useState<AdminReview[]>([])
  const [tab, setTab] = useState<Tab>('pending')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState('')
  const [confirmId, setConfirmId] = useState('')

  const failure = (problem: unknown) => {
    setError(problem instanceof Error ? problem.message : 'Could not load reviews.')
    if (!loadSession()) setSession(null)
  }
  const refresh = async (current: Session) => {
    try { setReviews(await listReviews(current)); setError('') } catch (problem) { failure(problem) }
  }
  useEffect(() => {
    if (!session) return undefined
    let live = true
    listReviews(session).then((rows) => { if (live) { setReviews(rows); setError('') } }).catch((problem) => { if (live) failure(problem) })
    return () => { live = false }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session])

  const login = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    setBusy('login'); setError('')
    try { setSession(await signIn(String(form.get('email') ?? '').trim(), String(form.get('password') ?? ''))) }
    catch (problem) { setError(problem instanceof Error ? problem.message : 'Could not sign in.') }
    setBusy('')
  }
  const act = async (id: string, job: () => Promise<void>) => {
    if (!session) return
    setBusy(id); setError('')
    try { await job(); setConfirmId(''); await refresh(session) } catch (problem) { setError(problem instanceof Error ? problem.message : 'Something went wrong.') }
    setBusy('')
  }

  if (!session) return <main className="admin-page"><div className="shell admin-login">
    <h1>Admin sign in</h1>
    <form className="contact-form" onSubmit={login}>
      <label htmlFor="ad-email">Email</label><input id="ad-email" name="email" type="email" autoComplete="username" required />
      <label htmlFor="ad-pass">Password</label><input id="ad-pass" name="password" type="password" autoComplete="current-password" required />
      {error && <p className="review-error" role="alert">{error}</p>}
      <button className="button button-primary" type="submit" disabled={busy === 'login'}>{busy === 'login' ? 'Signing in' : 'Sign in'}</button>
    </form>
  </div></main>

  const shown = reviews.filter((review) => review.status === tab)
  const count = (value: Tab) => reviews.filter((review) => review.status === value).length
  return <main className="admin-page"><div className="shell">
    <div className="admin-head"><h1>Reviews</h1><div><span>{session.email}</span><button type="button" className="admin-link" onClick={() => { signOut(); setSession(null); setReviews([]) }}>Sign out</button></div></div>
    <div className="admin-tabs" role="tablist">{TABS.map((value) => <button key={value} type="button" role="tab" aria-selected={tab === value} onClick={() => setTab(value)}>{value[0].toUpperCase() + value.slice(1)} <b>{count(value)}</b></button>)}</div>
    {error && <p className="review-error" role="alert">{error}</p>}
    {!shown.length && <p className="admin-empty">Nothing here.</p>}
    <ul className="admin-list">{shown.map((review) => <li key={review.id} className="admin-card">
      <Avatar id={review.avatar} size={52} />
      <div className="admin-body">
        <div className="admin-line"><strong>{review.name}</strong>{review.role && <span>{review.role}</span>}<span className="admin-stars" role="img" aria-label={review.rating + ' out of 5'}>{[1, 2, 3, 4, 5].map((n) => <Star key={n} size={14} fill={n <= review.rating ? 'currentColor' : 'none'} strokeWidth={1.6} />)}</span></div>
        <p>{review.comment}</p>
        <small>{review.email || 'no email'} · {review.createdAt ? new Date(review.createdAt).toLocaleString() : ''}</small>
      </div>
      <div className="admin-actions">
        {review.status !== 'approved' && <button type="button" className="admin-ok" disabled={busy === review.id} onClick={() => act(review.id, () => setStatus(session, review.id, 'approved'))}><Check size={16} /> Approve</button>}
        {review.status === 'pending' && <button type="button" disabled={busy === review.id} onClick={() => act(review.id, () => setStatus(session, review.id, 'rejected'))}><X size={16} /> Reject</button>}
        {review.status !== 'pending' && <button type="button" disabled={busy === review.id} onClick={() => act(review.id, () => setStatus(session, review.id, 'pending'))}><Undo2 size={16} /> Back to pending</button>}
        {confirmId === review.id
          ? <button type="button" className="admin-danger" disabled={busy === review.id} onClick={() => act(review.id, () => removeReview(session, review.id))}>Confirm delete</button>
          : <button type="button" className="admin-danger-quiet" onClick={() => setConfirmId(review.id)}><Trash2 size={16} /> Delete</button>}
      </div>
    </li>)}</ul>
  </div></main>
}
