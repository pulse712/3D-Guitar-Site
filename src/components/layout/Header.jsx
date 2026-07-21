import { useState } from 'react'

const LINKS = [
  'HOME',
  'FINGER PROTECTORS',
  'MORE GUITARS',
  'ABOUT US',
  'CONTACT US',
  'POLICIES',
]

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="container">
        <div className="header-row">
          <a className="logo" href="#">
            <span className="logo-main">GALAXY</span>
            <span className="logo-sub">GUITAR PRODUCTS USA®</span>
          </a>
          <button
            type="button"
            className="nav-toggle"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <span /><span /><span />
          </button>
          <nav className={`main-nav ${open ? 'open' : ''}`} aria-label="Primary">
            {LINKS.map((link) => (
              <a key={link} className="chrome-tab" href="#">
                {link}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  )
}
