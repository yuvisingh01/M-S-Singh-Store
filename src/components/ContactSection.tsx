import { useState } from 'react'
import { Check, Copy, MapPin, Phone } from 'lucide-react'
import { business } from '../config/business'

export function ContactSection() {
  const [copied, setCopied] = useState(false)

  const copyAddress = async () => {
    await navigator.clipboard.writeText(business.address)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  return (
    <section className="contact" id="contact">
      <div className="contact-content">
        <p className="eyebrow">Visit the store</p>
        <h2>Find us in Tezu.</h2>
        <address>{business.address}</address>
        <button className="copy-button" type="button" onClick={copyAddress}>
          {copied ? <Check size={15} /> : <Copy size={15} />}
          {copied ? 'Address copied' : 'Copy address'}
        </button>
        <div className="contact-actions">
          <a href={`tel:${business.phone}`}><Phone size={17} />{business.phone}</a>
          <a href={business.google.directionsUrl} target="_blank" rel="noreferrer"><MapPin size={17} />Get directions</a>
        </div>
      </div>
      <div className="contact-map">
        <iframe
          title="OpenStreetMap showing M/S Singh Store"
          src="https://www.openstreetmap.org/export/embed.html?bbox=96.1580%2C27.9237%2C96.1680%2C27.9317&amp;layer=mapnik&amp;marker=27.9277138%2C96.1629228"
          loading="lazy"
        />
      </div>
    </section>
  )
}
