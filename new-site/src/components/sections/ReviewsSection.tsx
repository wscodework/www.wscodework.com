import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import ReviewStack from '../ui/review-stack'
import { fetchApprovedReviews, type Review } from '../../lib/reviews'
import { site } from '../../content/site'

/** Renders nothing until at least one approved review exists. */
export function ReviewsSection() {
  const [reviews, setReviews] = useState<Review[]>([])

  useEffect(() => {
    const controller = new AbortController()
    fetchApprovedReviews(controller.signal).then(setReviews).catch(() => {})
    return () => controller.abort()
  }, [])

  if (!reviews.length) return null
  const copy = site.reviews
  return <section id="reviews" className="reviews-section" aria-labelledby="reviews-title">
    <div className="shell reviews-layout">
      <div className="reviews-copy">
        <h2 id="reviews-title">{copy.title}</h2>
        <p>{copy.lead}</p>
        <Link className="button button-ghost" to="/review">{copy.cta} <ArrowUpRight size={17} /></Link>
      </div>
      <div className="reviews-stage"><ReviewStack reviews={reviews} label={copy.stackLabel} defaultOpen /></div>
    </div>
  </section>
}
