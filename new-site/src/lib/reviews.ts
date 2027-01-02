import { avatarIds, isPhotoAvatar } from '../components/avatar-data'

export type Review = { id: string; name: string; role: string; rating: number; comment: string; avatar: string; createdAt: string }
export type ReviewInput = { name: string; role: string; email: string; rating: number; comment: string; avatar: string }

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined
const TABLE = '/rest/v1/feedbacks'
export const reviewsConfigured = Boolean(url && key)

const headers = (extra: Record<string, string> = {}) => ({ apikey: key ?? '', Authorization: 'Bearer ' + key, 'Content-Type': 'application/json', ...extra })

/** Approved reviews only. The email column is never requested, so it never reaches the browser. */
export async function fetchApprovedReviews(signal?: AbortSignal): Promise<Review[]> {
  if (!reviewsConfigured) return []
  const query = '?select=id,display_name,role,rating,comment,avatar,timestamp&status=eq.approved&display_name=not.is.null&order=timestamp.desc&limit=12'
  const response = await fetch(url + TABLE + query, { headers: headers(), signal })
  if (!response.ok) return []
  const rows: Array<Record<string, unknown>> = await response.json()
  return rows
    .filter((row) => typeof row.comment === 'string' && row.comment.trim())
    .map((row) => ({
      id: String(row.id),
      name: String(row.display_name ?? 'Client'),
      role: String(row.role ?? ''),
      rating: Math.min(5, Math.max(1, Number(row.rating) || 5)),
      comment: String(row.comment),
      avatar: isPhotoAvatar(String(row.avatar)) ? String(row.avatar) : avatarIds.includes(String(row.avatar)) ? String(row.avatar) : avatarIds[0],
      createdAt: String(row.timestamp ?? ''),
    }))
}

/** New reviews always start as pending. An admin has to approve them before they appear on the site. */
export async function submitReview(input: ReviewInput) {
  if (!reviewsConfigured) throw new Error('Reviews are not available right now. Please email us instead.')
  const response = await fetch(url + TABLE, {
    method: 'POST',
    headers: headers({ Prefer: 'return=minimal' }),
    body: JSON.stringify({
      display_name: input.name.trim(),
      role: input.role.trim() || null,
      email: input.email.trim(),
      rating: input.rating,
      comment: input.comment.trim(),
      avatar: isPhotoAvatar(input.avatar) || avatarIds.includes(input.avatar) ? input.avatar : avatarIds[0],
      status: 'pending',
    }),
  })
  if (!response.ok) throw new Error('We could not send your review. Please try again in a moment.')
}
