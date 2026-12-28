import { Star } from 'lucide-react'
import { business } from '../config/business'
import { testimonials } from '../data/testimonials'

export function ReviewsSection() {
  return (
    <section className="section reviews" id="reviews">
      <div className="section-heading">
        <div className="section-intro">
          <p className="eyebrow">Customer reviews</p>
          <h2>{business.google.rating}<span className="rating-suffix"> / 5</span></h2>
        </div>
        <a className="text-link" href={business.google.mapsUrl} target="_blank" rel="noreferrer">
          Read all {business.google.reviewCount} reviews <span aria-hidden="true">↗</span>
        </a>
      </div>
      <div className="review-strip">
        {testimonials.map(({ name, rating, text }) => (
          <article className="review-item" key={name}>
            <div className="review-stars" aria-label={`${rating} out of 5 stars`}>
              {Array.from({ length: rating }, (_, index) => <Star key={index} size={14} fill="currentColor" aria-hidden="true" />)}
            </div>
            <blockquote>“{text}”</blockquote>
            <cite>{name}</cite>
          </article>
        ))}
      </div>
      <a className="write-review" href={business.google.reviewUrl} target="_blank" rel="noreferrer">
        Write a Google review
      </a>
    </section>
  )
}
