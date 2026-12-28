import { ArrowUpRight } from 'lucide-react'
import { business } from '../config/business'

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <a className="footer-name" href="#home">
        <img className="brand-logo" src={`${import.meta.env.BASE_URL}logo.svg`} alt="" />
        {business.name}
      </a>
      <span>Wholesale grocer · Tezu</span>
      <a href={business.google.mapsUrl} target="_blank" rel="noreferrer">Google Maps ↗</a>
      <a className="footer-credit" href="https://www.linkedin.com/in/yuvraj-kumar-singh-9200591bb/" target="_blank" rel="noreferrer">
        Designed &amp; Developed by <span>Yuvraj Singh</span>
        <ArrowUpRight size={13} aria-hidden="true" />
      </a>
    </footer>
  )
}
