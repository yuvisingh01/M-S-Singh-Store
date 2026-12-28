import { useState } from 'react'
import { ArrowUpRight, ChevronLeft, ChevronRight, MapPin, Phone, Star } from 'lucide-react'
import { business } from '../config/business'
import { storePhotos } from '../data/photos'

export function Hero() {
  const [activePhotoIndex, setActivePhotoIndex] = useState(1)
  const activePhoto = storePhotos[activePhotoIndex]

  const changePhoto = (direction: -1 | 1) => {
    setActivePhotoIndex((current) => (current + direction + storePhotos.length) % storePhotos.length)
  }

  return (
    <>
      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="hero-kicker">Wholesale grocer <i aria-hidden="true">/</i> Tezu</p>
          <h1>{business.name}</h1>
          <p className="hero-tagline">{business.tagline}</p>
          <p className="hero-description">{business.description}</p>
          <div className="hero-actions">
            <a className="button button-primary" href={`tel:${business.phone}`}>
              <Phone size={17} aria-hidden="true" /> Call the store
            </a>
            <a className="button button-secondary" href={business.google.directionsUrl} target="_blank" rel="noreferrer">
              <MapPin size={17} aria-hidden="true" /> Get directions
            </a>
          </div>
        </div>
        <figure className="hero-feature" role="region" aria-roledescription="carousel" aria-label="Photos of M/S Singh Store">
          <div className="hero-carousel">
            <a className="hero-image-link" href={activePhoto.mapsUrl} target="_blank" rel="noreferrer" aria-label={`${activePhoto.caption}. Open this photo on Google Maps`}>
              <img
                key={activePhoto.src}
                src={activePhoto.src}
                alt={activePhoto.alt}
                width={activePhoto.width}
                height={activePhoto.height}
                fetchPriority={activePhotoIndex === 1 ? 'high' : 'auto'}
              />
            </a>
            <div className="carousel-controls">
              <button type="button" aria-label="Previous photo" onClick={() => changePhoto(-1)}>
                <ChevronLeft size={19} aria-hidden="true" />
              </button>
              <button type="button" aria-label="Next photo" onClick={() => changePhoto(1)}>
                <ChevronRight size={19} aria-hidden="true" />
              </button>
            </div>
          </div>
          <figcaption className="hero-carousel-caption" aria-live="polite">
            <span>{activePhoto.caption}</span>
            <a href={activePhoto.mapsUrl} target="_blank" rel="noreferrer" aria-label="Open this photo on Google Maps">
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </figcaption>
          <div className="carousel-dots" aria-label="Choose a store photo">
            {storePhotos.map((photo, index) => (
              <button
                type="button"
                key={photo.src}
                className={index === activePhotoIndex ? 'active' : ''}
                aria-label={`Show photo ${index + 1}: ${photo.caption}`}
                aria-current={index === activePhotoIndex ? 'true' : undefined}
                onClick={() => setActivePhotoIndex(index)}
              />
            ))}
          </div>
          <div className="hero-feature-location"><MapPin size={14} aria-hidden="true" /> Tezu, Arunachal Pradesh</div>
        </figure>
      </section>
      <div className="facts-strip" aria-label="Store at a glance">
        <div className="fact-item">
          <strong><Star size={15} fill="currentColor" aria-hidden="true" /> {business.google.rating}</strong>
          <span>{business.google.reviewCount} Google reviews</span>
        </div>
        <div className="fact-item">
          <strong>{business.category}</strong>
          <span>{business.tagline}</span>
        </div>
        <div className="fact-item">
          <strong>Tezu</strong>
          <span>Arunachal Pradesh</span>
        </div>
      </div>
    </>
  )
}
