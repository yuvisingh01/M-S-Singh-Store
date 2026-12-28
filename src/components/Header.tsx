import { useState } from 'react'
import { Menu, Phone, X } from 'lucide-react'
import { business } from '../config/business'

const links = [
  ['About', '#about'],
  ['Hours', '#hours'],
  ['Reviews', '#reviews'],
  ['Contact', '#contact'],
]

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label={`${business.name} home`}>
        <img className="brand-logo" src={`${import.meta.env.BASE_URL}logo.svg`} alt="" />
        <span className="brand-copy">
          <strong>{business.name}</strong>
          <small>{business.category}</small>
        </span>
      </a>
      <nav className={menuOpen ? 'nav nav-open' : 'nav'} aria-label="Main navigation">
        {links.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
        ))}
      </nav>
      <a className="header-call" href={`tel:${business.phone}`}>
        <Phone size={17} aria-hidden="true" /> Call now
      </a>
      <button
        className="menu-button"
        type="button"
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X /> : <Menu />}
      </button>
    </header>
  )
}
