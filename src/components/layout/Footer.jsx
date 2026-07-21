export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <p className="logo-main">GALAXY</p>
          <p className="logo-sub">GUITAR PRODUCTS USA®</p>
          <p>
            For 30 Years Galaxy has provided Musicians Worldwide unique guitars &amp; specialized
            services to keep them making music. Join us on your musical journey — welcome aboard!
          </p>
          <p className="footer-meta">
            Galaxy Guitar Products USA · United States of America<br />
            International Tel: 702-476-9031 · Open 10 AM–9 PM Pacific
          </p>
          <form className="subscribe" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="Email address" aria-label="Email" />
            <button type="submit" className="btn primary">Subscribe</button>
          </form>
        </div>
        <div>
          <h4>Quick Links</h4>
          <ul className="footer-links">
            {['Galaxy Custom Guitars', 'Finger Protectors', 'More Guitars', 'About Us', 'Contact Us', 'Policies', 'Testimonials'].map((l) => (
              <li key={l}><a href="#">{l}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h4>We Ship Worldwide</h4>
          <p className="payments">We Accept</p>
          <div className="badges">
            {['DISCOVER', 'VISA', 'MASTERCARD', 'AMEX'].map((b) => (
              <span key={b} className="badge">{b}</span>
            ))}
          </div>
          <h4 className="mt">Follow Us</h4>
          <div className="social">
            {['f', '▶', 'P', '◉'].map((s) => (
              <a key={s} href="#" aria-label={`Social ${s}`}>{s}</a>
            ))}
          </div>
        </div>
        <div>
          <h4>Website Security &amp; Trust</h4>
          <ul className="trust-list">
            <li>✓ Rapid SECURE</li>
            <li>✓ Norton Safe Shopping</li>
            <li>✓ Google Safe Browsing</li>
          </ul>
          <h4 className="mt">Supporting</h4>
          <ul className="trust-list">
            <li>✚ American Red Cross Supporter</li>
            <li>★ Wounded Warrior Supporter</li>
            <li>◆ Disabled Veterans Supporter</li>
          </ul>
        </div>
      </div>
      <p className="copyright">
        Galaxy Guitar Products USA™ · Copyright © 1996–2026 · All rights reserved
      </p>
    </footer>
  )
}
