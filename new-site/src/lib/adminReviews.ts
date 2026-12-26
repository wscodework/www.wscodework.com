export type AdminReview = { id: string; name: string; role: string; email: string; rating: number; comment: string; avatar: string; status: 'pending' | 'approved' | 'rejected'; createdAt: string }
export type Session = { token: string; email: string; expiresAt: number }

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined
const KEY = 'ws-admin-session'

const json = (token?: string, extra: Record<string, string> = {}) => ({ apikey: key ?? '', Authorization: 'Bearer ' + (token ?? key), 'Content-Type': 'application/json', ...extra })

export function loadSession(): Session | null {
  try {
    const saved = JSON.parse(sessionStorage.getItem(KEY) ?? 'null') as Session | null
    return saved && saved.expiresAt > Date.now() + 15000 ? saved : null
  } catch { return null }
}
export function signOut() { sessionStorage.removeItem(KEY) }

/** Supabase Auth email + password sign in. The session lives in this tab only and ends after about an hour. */
export async function signIn(email: string, password: string): Promise<Session> {
  if (!url || !key) throw new Error('Supabase is not configured for this build.')
  const response = await fetch(url + '/auth/v1/token?grant_type=password', { method: 'POST', headers: json(), body: JSON.stringify({ email, password }) })
  if (!response.ok) throw new Error(response.status === 400 ? 'Wrong email or password.' : 'Could not sign in. Try again.')
  const data = await response.json()
  const session: Session = { token: data.access_token, email: data.user?.email ?? email, expiresAt: Date.now() + (data.expires_in ?? 3600) * 1000 }
  sessionStorage.setItem(KEY, JSON.stringify(session))
  return session
}

const COLUMNS = 'id,display_name,role,email,rating,comment,avatar,status,timestamp'

export async function listReviews(session: Session): Promise<AdminReview[]> {
  const response = await fetch(url + '/rest/v1/feedbacks?select=' + COLUMNS + '&order=timestamp.desc&limit=200', { headers: json(session.token) })
  if (response.status === 401) { signOut(); throw new Error('Your session ended. Please sign in again.') }
  if (!response.ok) throw new Error('Could not load reviews.')
  const rows: Array<Record<string, unknown>> = await response.json()
  return rows.map((row) => ({
    id: String(row.id),
    name: String(row.display_name ?? '') || 'No name (older entry)',
    role: String(row.role ?? ''),
    email: String(row.email ?? ''),
    rating: Number(row.rating) || 0,
    comment: String(row.comment ?? ''),
    avatar: String(row.avatar ?? ''),
    status: row.status === 'approved' || row.status === 'rejected' ? row.status : 'pending',
    createdAt: String(row.timestamp ?? ''),
  }))
}

export async function setStatus(session: Session, id: string, status: 'approved' | 'rejected' | 'pending') {
  const response = await fetch(url + '/rest/v1/feedbacks?id=eq.' + encodeURIComponent(id), { method: 'PATCH', headers: json(session.token, { Prefer: 'return=representation' }), body: JSON.stringify({ status }) })
  const rows = response.ok ? await response.json() : []
  if (!rows.length) throw new Error('Not allowed. Check that this login is listed in the admins table.')
}

export async function removeReview(session: Session, id: string) {
  const response = await fetch(url + '/rest/v1/feedbacks?id=eq.' + encodeURIComponent(id), { method: 'DELETE', headers: json(session.token, { Prefer: 'return=representation' }) })
  const rows = response.ok ? await response.json() : []
  if (!rows.length) throw new Error('Not allowed. Check that this login is listed in the admins table.')
}
