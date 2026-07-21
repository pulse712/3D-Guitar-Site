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
        <div className="header-top-row">
          {/* Logo box — neon bordered, top-left */}
          <a className="logo-box" href="#">
            <span className="logo-main">GALAXY</span>
            <span className="logo-line2">GUITAR</span>
            <span className="logo-line3">PRODUCTS USA®</span>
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
        </div>

        {/* Nav bar sits below logo row */}
        <nav className={`main-nav ${open ? 'open' : ''}`} aria-label="Primary">
          {LINKS.map((link) => (
            <a key={link} className="chrome-tab" href="#">
              {link}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
