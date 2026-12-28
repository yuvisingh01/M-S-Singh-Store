import { business } from '../config/business'

export function AboutSection() {
  return (
    <section className="section about" id="about">
      <div className="section-intro">
        <p className="eyebrow">M/S Singh Store</p>
        <h2>Wholesale grocer in Tezu.</h2>
      </div>
      <div className="about-copy">
        <p>{business.description}</p>
        <a className="text-link" href={business.google.mapsUrl} target="_blank" rel="noreferrer">
          View the Google Maps listing <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  )
}
