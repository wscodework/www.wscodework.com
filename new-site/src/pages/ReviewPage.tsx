import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Camera, Star, X } from 'lucide-react'
import { Avatar } from '../components/Avatar'
import { avatarIds } from '../components/avatar-data'
import { submitReview } from '../lib/reviews'
import { photoToAvatar } from '../lib/photo'
import { site } from '../content/site'
import { usePageMeta } from '../lib/seo'
import { reviewSeo } from '../content/seo'

type Status = 'idle' | 'sending' | 'done' | 'error'

export function ReviewPage() {
  const copy = site.reviews.page
  const [avatar, setAvatar] = useState(avatarIds[0])
  const [photo, setPhoto] = useState('')
  const [photoProblem, setPhotoProblem] = useState('')
  const picker = useRef<HTMLInputElement>(null)
  const [rating, setRating] = useState(5)
  const [text, setText] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')
  usePageMeta(reviewSeo)

  function fail(message: string) {
    setError(message)
    setStatus('error')
  }

  const choosePhoto = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    try {
      const result = await photoToAvatar(file)
      setPhoto(result)
      setAvatar(result)
      setPhotoProblem('')
    } catch {
      setPhotoProblem(copy.photoError)
    }
  }
  const removePhoto = () => { setPhoto(''); setAvatar(avatarIds[0]) }

  const send = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    if (String(form.get('website') ?? '')) return // honeypot: real visitors never fill this in
    const name = String(form.get('name') ?? '').trim()
    const email = String(form.get('email') ?? '').trim()
    if (name.length < 2) return fail('Please enter your name.')
    if (!/^\S+@\S+\.\S+$/.test(email)) return fail('Please enter a valid email address.')
    if (text.trim().length < 20) return fail('Please write at least a couple of sentences (20 characters).')
    setStatus('sending')
    setError('')
    try {
      await submitReview({ name, role: String(form.get('role') ?? ''), email, rating, comment: text, avatar })
      setStatus('done')
    } catch (problem) {
      fail(problem instanceof Error ? problem.message : 'Something went wrong. Please try again.')
    }
  }

  return <main className="review-page"><div className="shell review-layout-page">
    <div className="review-intro">
      <Link className="back-link" to="/"><ArrowLeft size={17} /> {copy.back}</Link>
      <h1>{copy.title}</h1>
      <p>{copy.description}</p>
    </div>
    {status === 'done' ? <div className="review-thanks" role="status"><Avatar id={avatar} size={72} /><p>{copy.thanks}</p><Link className="button button-primary" to="/">{copy.back}</Link></div> : <form className="contact-form review-form" onSubmit={send} noValidate>
      <fieldset className="review-avatars"><legend>{copy.avatarLabel}</legend>
        <div role="radiogroup" aria-label={copy.avatarLabel}>
          {avatarIds.map((id) => <button key={id} type="button" role="radio" aria-checked={avatar === id} aria-label={'Avatar ' + id} className="review-avatar" data-on={avatar === id || undefined} onClick={() => { setAvatar(id); setPhoto('') }}><Avatar id={id} size={52} /></button>)}
        </div>
        <div className="review-photo">
          {photo ? <img className="review-photo-preview" src={photo} alt="Your chosen photo" width={56} height={56} /> : <span className="review-photo-empty" aria-hidden="true"><Camera size={22} /></span>}
          <div>
            <p className="review-photo-title">{copy.photoLabel}</p>
            <div className="review-photo-actions">
              <button type="button" className="review-photo-button" onClick={() => picker.current?.click()}>{photo ? copy.photoChange : copy.photoUpload}</button>
              {photo && <button type="button" className="review-photo-button review-photo-remove" onClick={removePhoto}><X size={14} /> {copy.photoRemove}</button>}
            </div>
          </div>
          <input ref={picker} className="review-photo-input" type="file" accept="image/*" onChange={choosePhoto} aria-label={copy.photoUpload} />
        </div>
        <small className="review-photo-note">{copy.photoNote}</small>
        {photoProblem && <p className="review-error" role="alert">{photoProblem}</p>}
      </fieldset>
      <label htmlFor="rv-name">{copy.name}</label>
      <input id="rv-name" name="name" maxLength={60} autoComplete="name" required />
      <label htmlFor="rv-role">{copy.role}</label>
      <input id="rv-role" name="role" maxLength={80} autoComplete="organization-title" />
      <label htmlFor="rv-email">{copy.email}</label>
      <input id="rv-email" name="email" type="email" autoComplete="email" required />
      <fieldset className="review-rating"><legend>{copy.rating}</legend>
        <div role="radiogroup" aria-label={copy.rating}>
          {[1, 2, 3, 4, 5].map((n) => <button key={n} type="button" role="radio" aria-checked={rating === n} aria-label={n + (n === 1 ? ' star' : ' stars')} onClick={() => setRating(n)}><Star size={26} fill={n <= rating ? 'currentColor' : 'none'} strokeWidth={1.6} /></button>)}
        </div>
      </fieldset>
      <label htmlFor="rv-text">{copy.comment}</label>
      <textarea id="rv-text" rows={6} maxLength={800} value={text} onChange={(event) => setText(event.target.value)} required />
      <small>{text.length} / 800</small>
      <input className="review-trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <small className="review-privacy">Your details are used as described in our <Link to="/privacy">privacy policy</Link>.</small>
      {status === 'error' && <p className="review-error" role="alert">{error}</p>}
      <button className="button button-primary" type="submit" disabled={status === 'sending'}>{status === 'sending' ? copy.sending : copy.submit}</button>
    </form>}
  </div></main>
}
