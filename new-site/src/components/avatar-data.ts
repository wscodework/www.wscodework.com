export type Look = {
  id: string
  bg: string
  skin: string
  hair: string
  shirt: string
  style: 'short' | 'long' | 'bun' | 'curly' | 'cap' | 'beard' | 'bob' | 'spiky'
  glasses?: boolean
}

/** Illustrated, not photographic: reviewers pick one so nobody has to upload a picture of themselves. */
export const avatarLooks: Look[] = [
  { id: 'sky', bg: '#bfe3f5', skin: '#f6c9a3', hair: '#2b2a33', shirt: '#2f7fd0', style: 'short' },
  { id: 'peach', bg: '#ffd9c7', skin: '#e6a77c', hair: '#4a2a1d', shirt: '#e0634f', style: 'long' },
  { id: 'mint', bg: '#c9ecd9', skin: '#f2bf94', hair: '#8a4b25', shirt: '#2f9e72', style: 'bun' },
  { id: 'lilac', bg: '#ddd3f6', skin: '#8d5a3b', hair: '#1c1a24', shirt: '#7a5ad6', style: 'curly' },
  { id: 'sun', bg: '#ffeaa8', skin: '#f6c9a3', hair: '#d98a2b', shirt: '#2a3a52', style: 'cap' },
  { id: 'sand', bg: '#ead9c3', skin: '#c88b62', hair: '#2b2a33', shirt: '#5b6b7a', style: 'beard', glasses: true },
  { id: 'rose', bg: '#f8d2de', skin: '#f2bf94', hair: '#6a2b3f', shirt: '#d8527e', style: 'bob' },
  { id: 'teal', bg: '#bfe8e6', skin: '#6f4529', hair: '#14121a', shirt: '#17858a', style: 'spiky', glasses: true },
]

export const avatarIds = avatarLooks.map((look) => look.id)

export const findLook = (id?: string | null) => avatarLooks.find((look) => look.id === id) ?? avatarLooks[0]


/** A reviewer's own photo, stored as a small square JPEG data URL (made in the browser, see lib/photo.ts). */
export const isPhotoAvatar = (value?: string | null): value is string => typeof value === 'string' && value.length <= 60000 && /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(value)
