import { ArrowUpRight } from 'lucide-react'
import { business } from '../config/business'
import { storePhotos } from '../data/photos'

export function PhotoGallery() {
  return (
    <section className="photo-gallery section" id="photos">
      <div className="photo-gallery-heading">
        <div>
          <p className="eyebrow">Around the shop</p>
          <h2>Inside M/S Singh Store.</h2>
          <p>Shelves, packaged goods and bulk staples inside the store.</p>
        </div>
        <a className="photo-all-link" href={business.google.mapsUrl} target="_blank" rel="noreferrer">
          <span>See all {business.google.photoCount} photos on Google Maps</span>
          <ArrowUpRight size={18} aria-hidden="true" />
        </a>
      </div>
      <div className="photo-grid">
        {storePhotos.map((photo) => (
          <a
            className="photo-tile"
            href={photo.mapsUrl}
            key={photo.src}
            target="_blank"
            rel="noreferrer"
            aria-label={`${photo.caption}. Open this photo on Google Maps`}
          >
            <span className="photo-image">
              <img
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                loading="lazy"
              />
            </span>
            <span className="photo-caption">
              <span>{photo.caption}</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </span>
          </a>
        ))}
      </div>
    </section>
  )
}
